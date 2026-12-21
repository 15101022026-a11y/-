export function reservation({product, locale, assetBase, escape, icon, limit, price}) {
  const en = locale === 'en', s = product[locale];
  const t = (english, chinese) => en ? english : chinese;
  const check = '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>';
  const row = (label, name) => `<div><dt>${label}</dt><dd data-r-value="${name}"></dd></div>`;
  return `<section class="reservation" id="reservation" hidden data-id="${product.id}" data-limit="${limit}" data-days="${product.days}" data-rate="${price || 0}" aria-labelledby="r-title">
    <div class="wrap r-wrap">
      <a id="r-back" href="./">${icon('ChevronDown',17)}${t('Back to itinerary','返回行程')}</a>
      <h1 id="r-title" tabindex="-1">${t('Book your tour','預訂行程')}</h1>
      <div class="r-layout">
        <div class="r-work">
          <form id="r-form" method="post">
            <fieldset>
              <legend>${icon('CalendarDays',21)}${t('Travel details','出發資料')}</legend>
              <div class="r-fields">
                <label>${t('Departure date','出發日期')}<select id="r-date" required><option value="">${t('Choose a departure','請選擇班期')}</option></select></label>
                <div><label for="r-people">${t('Travellers','同行人數')}</label>
                  <div class="r-counter">
                    <button type="button" data-r-step="-1" aria-label="${t('Remove one traveller','減少一人')}">−</button>
                    <input id="r-people" inputmode="numeric" type="number" min="1" max="${limit}" required value="2">
                    <button type="button" data-r-step="1" aria-label="${t('Add one traveller','增加一人')}">+</button>
                  </div>
                </div>
              </div>
              <p class="r-hint" id="r-range" hidden></p>
            </fieldset>
            <fieldset>
              <legend>${icon('Guests',22)}${t('Contact details','聯絡人資料')}</legend>
              <div class="r-fields">
                <label>${t('Full name','姓名')}<input type="text" id="r-name" autocomplete="name" required maxlength="80" pattern=".*\\S.*"></label>
                <label>${t('Email address','電子郵件地址')}<input id="r-email" type="email" inputmode="email" autocomplete="email" required maxlength="180"></label>
                <label class="r-wide">${t('Phone or WhatsApp','電話或 WhatsApp')} <small>${t('Optional','選填')}</small><input id="r-phone" autocomplete="tel" type="tel" maxlength="40" placeholder="${t('Include your country code','請包含國際區號')}"></label>
                <label class="r-wide">${t('Special requests','其他需求')} <small>${t('Optional','選填')}</small><textarea id="r-notes" rows="3" maxlength="800" placeholder="${t('Room preferences, dietary needs or questions','例如房型偏好、飲食需求或想詢問的事項')}"></textarea></label>
              </div>
            </fieldset>
            <p class="r-hint r-info"></p>
            <button class="button button-primary r-next" type="submit">${t('Review booking','核對預訂資料')}${icon('ChevronDown',18)}</button>
          </form>
          <section id="r-review" hidden>
            <div id="r-status" hidden>${check}<strong>${t('Request received','已收到預訂申請')}</strong></div>
            <h2>${t('Booking details','預訂資料')}</h2>
            <dl class="r-list">
              <div id="r-number" hidden><dt>${t('Request reference','申請編號')}</dt><dd></dd></div>
              ${row(t('Tour','行程'),'tour')}
              ${row(t('Departure','出發日期'),'date')}
              ${row(t('Return','回程日期'),'return')}
              ${row(t('Travellers','同行人數'),'people')}
              ${row(t('Contact','聯絡人'),'name')}
              ${row(t('Email','電子郵件'),'email')}
              ${row(t('Phone','電話'),'phone')}
              ${row(t('Special requests','其他需求'),'notes')}
            </dl>
            <p class="r-hint r-info"></p>
            <p id="r-error" role="alert" hidden></p>
            <div class="r-controls">
              <button class="button button-secondary" type="button" id="r-edit">${t('Edit details','修改資料')}</button>
              <button class="button button-primary" type="button" id="r-send" hidden>${t('Submit request','提交預訂申請')}</button>
              <button class="button button-primary" type="button" id="r-copy" hidden>${t('Copy details','複製預訂資料')}</button>
            </div>
            <textarea id="r-output" aria-label="${t('Booking summary','預訂摘要')}" readonly rows="7" hidden></textarea>
            <p id="r-copy-status" role="status"></p>
          </section>
        </div>
        <aside class="r-summary" aria-label="${t('Trip summary','行程摘要')}">
          <img src="${assetBase}/${escape(product.poster)}" alt="" data-frame="${escape(product.poster)}" loading="lazy">
          <div class="r-summary-in">
            <p>${escape(s.duration)} · ${product.id}</p>
            <h2>${escape(s.title)}</h2>
            <dl class="r-list" aria-live="polite">
              ${row(t('Departure','出發日期'),'date')}
              ${row(t('Return','回程日期'),'return')}
              ${row(t('Travellers','同行人數'),'people')}
            </dl>
            <div class="r-total"><strong id="r-price"></strong><p id="r-terms"></p></div>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}
