const marked = require('marked');
const path = require('path');
const pug = require('pug');
const pmt = require('../services/DocMgmtService');
const legacyContent = require('../services/legacyContentService');
const sanitizeHtml = require('../utils/sanitizeHtml');
const renderTemplate = pug.compileFile(path.join(__dirname, '../views/pmt/template-content.pug'));

const PMT_TYPES = new Set(['Policy', 'Manual', 'Template']);
const TEMPLATE_TITLE_LABELS = new Set([
  'title', 'subject', 'subject line', 'subj', 'subj.',
  'email subject', 'e-mail subject', 'mail subject',
  'email title', 'e-mail title', 'mail title',
  '件名', '題名', '表題', 'タイトル',
  'メール件名', 'メールの件名', 'メールタイトル', 'メールのタイトル',
]);
const categoryLabels = {
  _account_related_: 'Account related',
  _order_item_statuses_: 'Order item statuses',
  _order_modifying_: 'Order modifying',
  _payment_shipping_: 'Payment shipping',
  _after_service_shipping_: 'After service shipping',
  _after_service_defect_: 'After service defect',
  _after_service_preowned_: 'After service preowned',
  _returns_refunds_: 'Returns refunds',
  _claims_cases_: 'Claims cases',
  _work_related_: 'Work related',
  _case_assist_: 'Case assist',
  _customer_dep_: 'Customer dep',
  _logistics_dep_: 'Logistics dep',
  _feedback_: 'Feedback',
  _other_: 'Other',
};
const PMT_CATEGORIES = new Set(Object.keys(categoryLabels));

function asyncHandler(handler) {
  return function handleAsyncRequest(req, res, next) {
    Promise.resolve(handler(req, res, next)).catch((error) => {
      if (error && error.message === 'Entry not found' && !error.status) {
        error.status = 404;
      }
      next(error);
    });
  };
}

function parsePositiveId(value, fieldName) {
  const normalized = String(value || '');
  if (!/^[1-9]\d*$/.test(normalized)) {
    const error = new Error(`Invalid ${fieldName}.`);
    error.status = 400;
    throw error;
  }
  const id = Number(normalized);
  if (!Number.isSafeInteger(id)) {
    const error = new Error(`Invalid ${fieldName}.`);
    error.status = 400;
    throw error;
  }
  return id;
}

function requireText(value, fieldName, maxLength, allowEmpty = false) {
  if (typeof value !== 'string' || (!allowEmpty && value.trim().length === 0) || value.length > maxLength) {
    const error = new Error(`Invalid ${fieldName}.`);
    error.status = 400;
    throw error;
  }
  return value;
}

function requireChoice(value, allowedValues, fieldName) {
  if (typeof value !== 'string' || !allowedValues.has(value)) {
    const error = new Error(`Invalid ${fieldName}.`);
    error.status = 400;
    throw error;
  }
  return value;
}

function parseParentIds(value) {
  const values = [].concat(value || []).slice(0, 100);
  return Array.from(new Set(values.map((id) => parsePositiveId(id, 'parent policy ID'))));
}

function splitTemplateBodies(text) {
  const bodies = [];
  let explanation = '';
  let lines = [];

  for (const line of text.split(/\r\n|\r|\n/)) {
    const marker = line.match(/^[ \t]*body[ \t]*[:：](.*)$/i);
    if (marker && marker[1].trim()) {
      const body = lines.join('\n');
      if (explanation || body.trim()) bodies.push({ explanation, body });
      explanation = marker[1].trim();
      lines = [];
    } else {
      lines.push(line);
    }
  }

  bodies.push({ explanation, body: explanation ? lines.join('\n') : text });
  return bodies;
}

function renderContent(markdown, type) {
  const text = String(markdown || '');
  if (type !== 'Template') {
    return sanitizeHtml(marked.parse(text));
  }

  const titleLine = text.match(/^([^:：\r\n]+)[:：]([^\r\n]*)(?:\r\n|\r|\n|$)/);
  const label = titleLine ? titleLine[1].trim().replace(/[ \t\u3000]+/g, ' ').toLowerCase() : '';
  const title = TEMPLATE_TITLE_LABELS.has(label) ? titleLine[2].trim() : '';
  const body = title ? text.slice(titleLine[0].length) : text;
  return renderTemplate({ title, bodies: splitTemplateBodies(body) });
}

exports.top = asyncHandler(async (req, res) => {
  const type = PMT_TYPES.has(req.query.type) ? req.query.type : null;
  const category = PMT_CATEGORIES.has(req.query.category) ? req.query.category : null;
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const entries = await pmt.fetchEntries({ type, category, search });
  entries.forEach((entry) => {
    entry.html = renderContent(entry.content_md, entry.type);
  });
  const logs = await pmt.fetchAllLogs({ action: 'flagged-for-review' });
  res.render('pmt/pmt', {
    entries: entries.concat(await legacyContent.fetchEntries(req, { type, category, search }))
      .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt)),
    query: { type: type || '', category: category || '', search },
    reviews: logs.length,
  });
});

exports.create = asyncHandler(async (req, res) => {
  const policies = await pmt.fetchPolicies();
  const selected = [];
  if (req.query.parent) {
    const parentId = parsePositiveId(req.query.parent, 'parent policy ID');
    if (!policies.some(policy => policy.id === parentId)) {
      throw Object.assign(new Error('Choose an active parent policy.'), { status: 400 });
    }
    selected.push(parentId);
  }
  let draft = {};
  if (req.query.legacy !== undefined) {
    const legacyId = parsePositiveId(req.query.legacy, 'legacy entry ID');
    const entry = await legacyContent.fetchEntry(req, legacyId);
    draft = {
      legacyId,
      title: entry.title,
      type: entry.type,
      category: PMT_CATEGORIES.has(entry.category) ? entry.category : '_other_',
      content: entry.contents.map(content => content.data).join('\n\n'),
      format: entry.type === 'Manual' ? 'html' : 'text',
    };
  }
  res.render('pmt/create', { query: req.query, policies, selected, draft, categories: categoryLabels });
});

exports.savenew = asyncHandler(async (req, res) => {
  const type = requireChoice(req.body.type, PMT_TYPES, 'entry type');
  const title = requireText(req.body.title, 'title', 255);
  const contentMarkdown = requireText(req.body.content_md, 'content', 1000000, true);
  const category = requireChoice(req.body.category, PMT_CATEGORIES, 'category');
  const parentIds = parseParentIds(req.body.policyIds);
  const id = await pmt.createEntry({
    type,
    title,
    content_md: contentMarkdown,
    category,
    parentIds,
    user: req.user.userid,
  });
  res.redirect(`/pmt/details/${id}`);
});

exports.legacyDetails = asyncHandler(async (req, res) => {
  const entryId = parsePositiveId(req.params.id, 'legacy entry ID');
  const entry = await legacyContent.fetchEntry(req, entryId);
  res.render('pmt/legacy', { entry });
});

exports.details = asyncHandler(async (req, res) => {
  const entryId = parsePositiveId(req.params.id, 'entry ID');
  const entry = await pmt.fetchEntry(entryId);
  entry.relatedEntries = await pmt.fetchRelatedEntries(entryId, entry.parentEntries.map(parent => parent.id));
  entry.entry.html = renderContent(entry.entry.content_md, entry.entry.type);
  entry.versions.forEach((version) => {
    version.html = renderContent(version.content_md, entry.entry.type);
  });
  const entryMap = {};
  for (const relatedEntry of entry.parentEntries.concat(entry.childEntries, entry.relatedEntries)) {
    entryMap[relatedEntry.id] = {
      archived: relatedEntry.archived,
      title: relatedEntry.title,
      type: relatedEntry.type,
      content_md: relatedEntry.content_md,
      html: renderContent(relatedEntry.content_md, relatedEntry.type),
    };
  }
  entry.parents = entry.parents.filter((parent) => entryMap[parent.parent_id]);
  entry.children = entry.children.filter((child) => entryMap[child.child_id]);
  res.render('pmt/details', { entry, entryMap });
});

exports.edit = asyncHandler(async (req, res) => {
  const entryId = parsePositiveId(req.params.id, 'entry ID');
  const entry = await pmt.fetchEntry(entryId);
  if (entry.entry.archived) return res.redirect(`/pmt/details/${entryId}`);
  const policies = (await pmt.fetchPolicies()).filter(policy => policy.id !== entryId);
  const selected = entry.parents.map(parent => parent.parent_id);
  res.render('pmt/edit', { entry, policies, selected, categories: categoryLabels });
});

exports.editentry = asyncHandler(async (req, res) => {
  const entryId = parsePositiveId(req.params.id, 'entry ID');
  const title = requireText(req.body.title, 'title', 255);
  const contentMarkdown = requireText(req.body.content_md, 'content', 1000000, true);
  const category = req.body.category === undefined
    ? undefined
    : requireChoice(req.body.category, PMT_CATEGORIES, 'category');
  const parentIds = parseParentIds(req.body.policyIds).filter((parentId) => parentId !== entryId);
  await pmt.updateEntry({
    entryId,
    title,
    category,
    newContentMarkdown: contentMarkdown,
    parentIds,
    user: req.user.userid,
  });
  res.redirect(`/pmt/details/${entryId}`);
});

function archiveHandler(archived) {
  return asyncHandler(async (req, res) => {
    const id = parsePositiveId(req.params.id, 'entry ID');
    await pmt.setArchived(id, archived, req.user.userid);
    res.redirect(`/pmt/details/${id}`);
  });
}

exports.archive = archiveHandler(true);
exports.restore = archiveHandler(false);

exports.deleteEntry = asyncHandler(async (req, res) => {
  if (req.user.role !== 'admin') {
    throw Object.assign(new Error('Administrator access required.'), { status: 403 });
  }
  await pmt.deleteEntry(parsePositiveId(req.params.id, 'entry ID'));
  res.redirect('/pmt');
});

exports.logs = asyncHandler(async (_req, res) => {
  const logs = await pmt.fetchAllLogs();
  res.render('pmt/logs', { logs });
});

exports.reviews = asyncHandler(async (_req, res) => {
  const logs = await pmt.fetchAllLogs({ action: 'flagged-for-review' });
  res.render('pmt/reviews', { logs });
});

exports.complete = asyncHandler(async (req, res) => {
  const logId = parsePositiveId(req.params.id, 'review ID');
  const completed = await pmt.markReviewCompleted({ logId, user: req.user.userid });
  if (!completed) {
    const error = new Error('Review item not found.');
    error.status = 404;
    throw error;
  }
  res.redirect('/pmt/reviews');
});
