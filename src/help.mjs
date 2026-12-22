const copy = {
  en: {
    help: 'Help', contact: 'Contact form', faq: 'FAQs', close: 'Close',
    name: 'Name', email: 'Email address', message: 'Message',
    prompt: 'What would you like to know about your trip?',
    note: 'Preview and copy your message here. This form doesn’t send or save it.',
    preview: 'Preview message', heading: 'Your message', edit: 'Edit message', copy: 'Copy message',
    copied: 'Message copied', manual: 'Text selected. Use Copy on your device.',
    missing: 'Please fill out this field.', invalid: 'Enter a valid email address.'
  },
  zh: {
    help: '帮助', contact: '联系表单', faq: '常见问题', close: '关闭',
    name: '姓名', email: '电子邮箱', message: '留言',
    prompt: '想了解哪条行程？有什么问题或出行需求？',
    note: '你可以在这里预览和复制留言。网站不会发送或保存留言。',
    preview: '预览留言', heading: '留言预览', edit: '修改留言', copy: '复制留言',
    copied: '留言已复制', manual: '文字已选中，请使用设备上的复制功能。',
    missing: '请填写此项。', invalid: '请输入有效的电子邮箱地址。'
  },
  hant: {
    help: '幫助', contact: '聯絡表單', faq: '常見問題', close: '關閉',
    name: '姓名', email: '電子郵件地址', message: '留言',
    prompt: '想了解哪個行程？有什麼問題或旅遊需求？',
    note: '你可以在這裡預覽和複製留言。網站不會傳送或儲存留言。',
    preview: '預覽留言', heading: '留言預覽', edit: '修改留言', copy: '複製留言',
    copied: '已複製留言', manual: '已選取文字，請使用裝置的複製功能。',
    missing: '請填寫此欄位。', invalid: '請輸入有效的電子郵件地址。'
  }
};

export function headerTools(locale, language, detail, icon) {
  const t = copy[locale];
  const faq = detail ? 'href="../../#faq" data-return="faq"' : 'href="#faq"';
  return `<div class="support-tools">
      ${language}
      <div class="help-menu">
        <button type="button" id="help-toggle" aria-expanded="false" aria-controls="help-options">
          <svg class="help-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.75"/><path d="M9.15 9a2.92 2.92 0 0 1 5.8.44c0 2.32-2.95 2.32-2.95 4.1"/><circle cx="12" cy="16.8" r="1.17" fill="currentColor" stroke="none"/>
          </svg>
          <span>${t.help}</span>${icon('ChevronDown',19)}
        </button>
        <div id="help-options" hidden>
          <button type="button" aria-haspopup="dialog" aria-controls="contact-dialog">${t.contact}</button>
          <a ${faq}>${t.faq}</a>
        </div>
      </div>
    </div>`;
}

export function contactDialog(locale, icon, services = false) {
  const t = copy[locale];
  const en = locale === 'en';
  const plan = services ? `<fieldset id="private-plan" disabled hidden>
        <legend class="sr-only">${en ? 'Private trip preferences' : '私人行程偏好'}</legend>
        <label>${en ? 'Destinations' : '目的地'}<input name="places" maxlength="150" placeholder="${en ? 'Beijing, Xi’an, Shanghai…' : '北京、西安、上海…'}"></label>
        <label>${en ? 'Travel dates' : '出發日期'}<input name="dates" maxlength="80" placeholder="${en ? 'Flexible' : '日期彈性'}"></label>
        <label>${en ? 'Travellers' : '同行人數'}<input name="travellers" type="number" min="1" step="1" inputmode="numeric" placeholder="2"></label>
      </fieldset>` : '';
  return `<dialog id="contact-dialog" aria-labelledby="contact-title" aria-describedby="contact-note">
    <div class="contact-heading">
      <h2 id="contact-title" tabindex="-1" autofocus>${t.contact}</h2>
      <button type="button" id="contact-close" aria-label="${t.close}">${icon('X',22)}</button>
    </div>
    ${services ? '<p id="service-intro" hidden></p>\n    ' : ''}<p id="contact-note">${t.note}</p>
    <form id="contact-form" method="dialog" data-empty="${t.missing}" data-invalid="${t.invalid}">
      ${plan ? plan + '\n      ' : ''}<label>${t.name}<input type="text" name="contactName" autocomplete="name" maxlength="80" required></label>
      <label>${t.email}<input type="email" name="contactEmail" autocomplete="email" maxlength="254" required></label>
      <label>${t.message}<textarea name="contactBody" rows="5" maxlength="2000" placeholder="${t.prompt}" required></textarea></label>
      <button type="submit" class="contact-primary">${t.preview}</button>
    </form>
    <section id="contact-preview" hidden>
      <label>${t.heading}<textarea id="contact-summary" rows="8" readonly></textarea></label>
      <div class="contact-actions">
        <button type="button" id="contact-edit">${t.edit}</button>
        <button type="button" class="contact-primary" id="contact-copy" data-done="${t.copied}" data-manual="${t.manual}">
          <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>
          ${t.copy}
        </button>
      </div>
      <p id="contact-status" role="status"></p>
    </section>
  </dialog>`;
}
