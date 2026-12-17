/* @ds-bundle: {"format":4,"namespace":"KKUK","components":[{"name":"Button"},{"name":"Chip"},{"name":"Tag"},{"name":"Card"},{"name":"TripCard"},{"name":"ListRow"},{"name":"SwitchTab"},{"name":"Toggle"},{"name":"Check"},{"name":"SelectRow"},{"name":"SearchField"},{"name":"NumberField"},{"name":"DateChip"},{"name":"Notice"},{"name":"AlertItem"},{"name":"Stepper"},{"name":"DayNav"},{"name":"PeriodField"},{"name":"ToggleRow"},{"name":"ChangeItem"},{"name":"ColorSwatch"},{"name":"Icon"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }

  /* Line icons, 24px grid. Substitutes drawn to match the Figma "ic" set (1.6px stroke, round caps). */
  var PATHS = {
    chevronRight: 'M9 5l7 7-7 7',
    chevronLeft: 'M15 5l-7 7 7 7',
    chevronDown: 'M5 9l7 7 7-7',
    search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M20 20l-4.2-4.2',
    check: 'M5.5 12.5l4.2 4.2L18.5 8',
    checkCircle: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8 12.3l2.8 2.8L16 9.8',
    plus: 'M12 5v14 M5 12h14',
    minus: 'M5 12h14',
    close: 'M6 6l12 12 M18 6L6 18',
    edit: 'M5 19h14 M7 15.5V13l8.5-8.5 2.5 2.5L9.5 15.5z',
    alert: 'M12 4.5L3 19.5h18z M12 10v4.5 M12 17.3v.2',
    info: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 11v5.5 M12 7.8v.2',
    more: 'M5 12h.01 M12 12h.01 M19 12h.01',
    bell: 'M6.5 16v-5a5.5 5.5 0 0 1 11 0v5l1.5 2h-14z M10 20.5h4',
    camera: 'M4 8.5h3.2L9 6h6l1.8 2.5H20V19H4z M12 10.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
    image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15.5 8.5h.01',
    imagePlus: 'M13 5H4v14h16v-7 M4 16l5-5 4 4 3-3 4 4 M18 3v6 M15 6h6',
    calendar: 'M4 6h16v14H4z M4 10.5h16 M8 3.5v4 M16 3.5v4',
    location: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z M12 7.5a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z',
    trash: 'M4.5 7h15 M9.5 7V4.5h5V7 M6.5 7l1 13h9l1-13 M10 11v5.5 M14 11v5.5',
    copy: 'M9 9h11v11H9z M15 9V4H4v11h5',
    restart: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3 M4.5 4.5V8H8',
    save: 'M5 4h11l3 3v13H5z M8 4v5h7V4 M8 20v-6h8v6',
    menu: 'M4 7h16 M4 12h16 M4 17h16'
  };

  function Icon(props) {
    var size = props.size || 24;
    var d = PATHS[props.name] || '';
    var dots = props.name === 'more';
    return h('svg', {
      className: cx('kk-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: dots ? 3 : (props.strokeWidth || 1.6), strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': props.label ? undefined : true, role: props.label ? 'img' : undefined, 'aria-label': props.label
    }, h('path', { d: d }));
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    return h('button', {
      type: props.type || 'button',
      className: cx('kk-btn', 'kk-btn--' + variant, props.size === 's' && 'kk-btn--s', props.block && 'kk-btn--block', props.className),
      disabled: props.disabled, onClick: props.onClick, style: props.style
    }, props.children);
  }

  function Chip(props) {
    var tone = props.selected ? 'selected' : (props.tone || 'white');
    var size = props.size || 's';
    return h('button', {
      type: 'button', 'aria-pressed': props.selected ? true : undefined,
      className: cx('kk-chip', 'kk-chip--' + size, 'kk-chip--' + tone, props.icon && 'kk-chip--has-icon', props.className),
      onClick: props.onClick, style: props.style
    }, props.icon ? h(Icon, { name: props.icon, size: 24 }) : null, props.children);
  }

  function Tag(props) {
    var color = props.color || 'lime';
    var sign = color === 'right' ? 'plus' : color === 'wrong' ? 'minus' : null;
    return h('span', { className: cx('kk-tag', 'kk-tag--' + color, props.className), style: props.style },
      sign ? h(Icon, { name: sign, size: 16 }) : null, props.children);
  }

  function Card(props) {
    var pad = props.padding == null ? 20 : props.padding;
    var style = Object.assign({ padding: typeof pad === 'number' ? pad + 'px' : pad }, props.style || {});
    return h('div', { className: cx('kk-card', props.variant === 'sheet' && 'kk-card--sheet', props.className), style: style }, props.children);
  }

  function TripCard(props) {
    var tags = props.tags || [];
    return h(props.onClick ? 'button' : 'div', { className: cx('kk-trip', props.className), onClick: props.onClick, type: props.onClick ? 'button' : undefined, style: props.style },
      h('div', { className: 'kk-trip__media' },
        props.image ? h('img', { src: props.image, alt: props.imageAlt || '' }) : (props.media || null),
        props.status ? h(Tag, { color: 'dark', className: 'kk-trip__status' }, props.status) : null),
      h('div', null,
        h('p', { className: 'kk-trip__title' }, props.title),
        props.period ? h('p', { className: 'kk-trip__meta' }, props.period) : null,
        props.route ? h('p', { className: 'kk-trip__meta' }, props.route) : null,
        tags.length ? h('div', { className: 'kk-trip__tags' }, tags.map(function (t, i) { return h(Tag, { key: i, color: t.color || 'lime' }, t.label); })) : null));
  }

  function ListRow(props) {
    if (props.icon) {
      return h('button', { type: 'button', className: cx('kk-row', 'kk-row--icon', props.className), onClick: props.onClick },
        h(Icon, { name: props.icon, size: 36, strokeWidth: 1.4 }), props.label);
    }
    return h('button', { type: 'button', className: cx('kk-row', props.pressed && 'kk-row--pressed', props.className), onClick: props.onClick },
      h('span', null, props.label), props.chevron === false ? null : h(Icon, { name: 'chevronRight', size: 36, strokeWidth: 1.5 }));
  }

  function SwitchTab(props) {
    var items = props.items || [{ value: 'trip', label: '내 여행' }, { value: 'story', label: '스토리' }];
    var hasIcons = items.some(function (it) { return it.icon; });
    return h('div', { role: 'tablist', className: cx('kk-switch', hasIcons && 'kk-switch--icons', props.className) },
      items.map(function (it) {
        var on = it.value === props.value;
        return h('button', {
          key: it.value, role: 'tab', type: 'button', 'aria-selected': on, className: 'kk-switch__item',
          onClick: function () { if (props.onChange) props.onChange(it.value); }
        }, it.icon ? h('img', { src: it.icon, alt: '' }) : null, it.label);
      }));
  }

  function Toggle(props) {
    return h('button', {
      type: 'button', role: 'switch', 'aria-checked': !!props.on, 'aria-label': props.label, className: cx('kk-toggle', props.className),
      onClick: function () { if (props.onChange) props.onChange(!props.on); }
    }, h('span', { className: 'kk-toggle__knob' }));
  }

  function Check(props) {
    return h('span', { className: cx('kk-check', props.on && 'kk-check--on', props.className), role: 'img', 'aria-label': props.on ? '선택됨' : '선택 안 됨' },
      props.on ? h(Icon, { name: 'check', size: 24, strokeWidth: 1.8 }) : null);
  }

  function SelectRow(props) {
    return h('button', {
      type: 'button', 'aria-pressed': !!props.selected, className: cx('kk-select', props.selected && 'kk-select--on', props.className),
      onClick: props.onClick, style: props.style
    },
      h('span', null,
        h('span', { className: 'kk-select__title' }, props.title),
        props.description ? h('span', { className: 'kk-select__desc' }, props.description) : null),
      h(Check, { on: props.selected }));
  }

  function SearchField(props) {
    return h('label', { className: cx('kk-search', props.className), style: props.style },
      h(Icon, { name: props.icon || 'search', size: 24 }),
      h('input', { type: 'text', placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange, 'aria-label': props.label || props.placeholder }));
  }

  function NumberField(props) {
    var width = props.width;
    return h('label', { className: cx('kk-num', props.className), style: Object.assign({ width: width }, props.style || {}) },
      props.label ? h('span', { className: 'kk-num__label' }, props.label) : null,
      props.helper ? h('span', { className: 'kk-num__help' }, props.helper) : null,
      h('span', { className: 'kk-num__box' },
        h('input', { type: 'number', inputMode: 'decimal', placeholder: props.placeholder || '숫자 입력', value: props.value, defaultValue: props.defaultValue, onChange: props.onChange }),
        props.unit === null ? null : h('span', { className: 'kk-num__unit' }, props.unit || 'cm')));
  }

  function DateChip(props) {
    return h('button', { type: 'button', role: 'tab', 'aria-selected': !!props.selected, className: cx('kk-date', props.className), onClick: props.onClick },
      h('span', { className: 'kk-date__wd' }, props.weekday),
      h('span', { className: 'kk-date__d' }, props.day));
  }

  function Notice(props) {
    var tone = props.tone || 'warning';
    var icon = tone === 'success' ? 'checkCircle' : tone === 'info' ? 'info' : 'alert';
    return h('div', { className: cx('kk-notice', 'kk-notice--' + tone, props.className), role: tone === 'warning' ? 'note' : undefined, style: props.style },
      h(Icon, { name: icon, size: 24 }),
      h('p', { style: { margin: 0, paddingTop: tone === 'success' ? 0 : 3 } }, props.title ? h('b', null, props.title + ' ') : null, props.children));
  }

  function AlertItem(props) {
    return h(props.onClick ? 'button' : 'div', {
      type: props.onClick ? 'button' : undefined, onClick: props.onClick,
      className: cx('kk-alert', props.className), style: Object.assign({ width: '100%', border: 0, borderBottom: '1px solid var(--gray-2)', textAlign: 'left' }, props.style || {})
    },
      h('div', null,
        h('div', { className: 'kk-alert__title' }, props.title),
        props.body ? h('div', { className: 'kk-alert__body' }, props.body) : null,
        props.meta ? h('div', { className: 'kk-alert__meta' }, props.meta) : null),
      props.isNew ? h(Tag, { color: 'lime' }, '새알림') : null);
  }

  function Stepper(props) {
    var steps = props.steps || ['이동수단', '여행정보', '여행테마', '완료'];
    var cur = props.current || 0;
    return h('div', { className: cx('kk-steps', props.className), style: { '--n': steps.length }, 'aria-label': (cur + 1) + '/' + steps.length + ' 단계' },
      steps.map(function (s, i) {
        return h('div', { key: s, className: cx('kk-step', i < cur && 'kk-step--done', i === cur && 'kk-step--current'), 'aria-current': i === cur ? 'step' : undefined },
          h('span', { className: 'kk-step__dot' }), s);
      }));
  }

  function DayNav(props) {
    return h('div', { className: cx('kk-daynav', props.className) },
      h('button', { type: 'button', 'aria-label': '이전 날짜', onClick: props.onPrev, disabled: props.prevDisabled }, h(Icon, { name: 'chevronLeft', size: 36, strokeWidth: 1.5 })),
      h('div', { className: 'kk-daynav__mid' },
        h('div', { className: 'kk-daynav__day' }, 'DAY ' + props.day, h('span', { className: 'kk-daynav__total' }, ' / ' + props.total)),
        props.date ? h('div', { className: 'kk-daynav__date' }, props.date) : null),
      h('button', { type: 'button', 'aria-label': '다음 날짜', onClick: props.onNext, disabled: props.nextDisabled }, h(Icon, { name: 'chevronRight', size: 36, strokeWidth: 1.5 })));
  }

  function PeriodField(props) {
    return h('div', { className: cx('kk-period', props.className), style: props.style },
      h('span', null, props.period), h('span', null, props.nights));
  }

  function ToggleRow(props) {
    return h('div', { className: cx('kk-togglerow', props.className), style: props.style },
      h('div', null,
        h('div', { className: 'kk-togglerow__title' }, props.title),
        props.description ? h('div', { className: 'kk-togglerow__desc' }, props.description) : null),
      h(Toggle, { on: props.on, onChange: props.onChange, label: props.title }));
  }

  function ChangeItem(props) {
    var tone = props.tone || 'wrong';
    return h('div', { className: cx('kk-change', 'kk-change--' + tone, props.className), style: props.style },
      h('span', { className: 'kk-change__tile' }, props.media || h(Icon, { name: tone === 'right' ? 'plus' : 'minus', size: 20 })),
      h('div', { style: { flex: 1, minWidth: 0 } },
        h('div', { className: 'kk-change__name' }, props.name),
        props.detail ? h('div', { className: 'kk-change__detail' }, props.detail) : null),
      props.action || null);
  }

  function ColorSwatch(props) {
    return h('button', {
      type: 'button', 'aria-pressed': !!props.selected, 'aria-label': props.label || ('색상 ' + props.color),
      className: cx('kk-swatch', props.className), onClick: props.onClick
    }, h('span', { className: 'kk-swatch__fill', style: { background: props.color } }));
  }

  window.KKUK = {
    Button: Button, Chip: Chip, Tag: Tag, Card: Card, TripCard: TripCard, ListRow: ListRow, SwitchTab: SwitchTab,
    Toggle: Toggle, Check: Check, SelectRow: SelectRow, SearchField: SearchField, NumberField: NumberField,
    DateChip: DateChip, Notice: Notice, AlertItem: AlertItem, Stepper: Stepper, DayNav: DayNav,
    PeriodField: PeriodField, ToggleRow: ToggleRow, ChangeItem: ChangeItem, ColorSwatch: ColorSwatch, Icon: Icon
  };
})();
