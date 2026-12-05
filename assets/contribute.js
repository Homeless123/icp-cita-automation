(() => {
  'use strict';
  const I18N = {
    es: {
      brand:'Tarifas claras, comunidad abierta', back:'Volver al comparador', eyebrow:'Aportación abierta · sin cuenta en LuzLibre', title:'Añade una tarifa eléctrica', lead:'Ayuda a mantener el comparador útil: introduce precios y condiciones publicados por la comercializadora. La propuesta se revisa antes de incorporarla al dataset público.', step1:'1. Completa los datos',step2:'2. Descarga o copia el JSON',step3:'3. Envíalo para revisión',
      identityTitle:'Identificación de la tarifa',identityDesc:'Usa el nombre exacto que aparece en la página oficial.',country:'País / mercado',type:'Tipo de tarifa',fixed:'Precio fijo',time:'Por periodos',indexed:'Indexada',quarterly:'Revisión trimestral',company:'Comercializadora',tariffName:'Nombre exacto de la tarifa',source:'URL oficial de la tarifa',sourceHint:'Preferimos la ficha oficial con precios y condiciones; no enlaces de afiliados.',date:'Fecha de consulta',email:'Email público de atención (opcional)',
      priceTitle:'Precios y condiciones',priceDesc:'Indica precios antes de impuestos. Consulta la ficha oficial y sus unidades.',energyHeading:'Energía · €/kWh',powerHeading:'Potencia por periodo',powerUnitLabel:'La fuente indica',unitDay:'€/kW/día',unitYear:'€/kW/año',flatHint:'Si la tarifa tiene precio único, repite el mismo precio en P1, P2 y P3.',powerHint:'Si no se cobra un periodo, indica 0. Si eliges €/kW/año, el formulario lo convierte automáticamente a €/kW/día para el dataset.',lockin:'Permanencia (meses)',promo:'Fin de promoción (opcional)',notes:'Notas y restricciones (opcional)',sva:'Incluye servicio adicional, seguro o bundle',tierSummary:'¿El precio cambia según el consumo anual?',tierHint:'Completa los tres campos solo si la tarifa publica un umbral de consumo y precios distintos a cada lado.',threshold:'Umbral (kWh/año)',underPrice:'Precio bajo el umbral (€/kWh)',overPrice:'Precio sobre el umbral (€/kWh)',
      privacyTitle:'Importante: solo información pública de tarifas',privacy:'No introduzcas facturas, CUPS, nombres de clientes, teléfonos ni otros datos personales. El formulario no envía ni guarda nada en un servidor: genera un archivo JSON en tu dispositivo. Una persona revisará la fuente y las condiciones antes de publicar la tarifa.',generate:'Validar y generar propuesta JSON',reset:'Limpiar formulario',reviewTitle:'¿Qué pasa después?',review1:'Valida que la URL sea una fuente oficial y que precios/unidades estén claros.',review2:'Comprueba condiciones, fecha, permanencia, promociones y servicios añadidos.',review3:'Si está completa, la propuesta se integra en el dataset abierto; si falta algo, se pide una aclaración.',reviewNote:'Enviar una propuesta no garantiza que aparezca publicada. No se aceptan ofertas sin fuente verificable. Para abrir el formulario de GitHub hace falta una cuenta gratuita; también puedes descargar el JSON y compartirlo por otro medio.',ready:'Propuesta preparada',outputTitle:'Revísala y envíala',outputDesc:'Descarga el JSON para conservar una copia; después abre el formulario de GitHub y pega el contenido para que el equipo lo revise.',download:'Descargar JSON',copy:'Copiar JSON',issue:'Abrir envío en GitHub',footer:'LuzLibre es gratuito y abierto. Las propuestas son públicas y se revisan antes de incorporarse al comparador.',invalidSource:'La fuente debe ser una dirección oficial segura que empiece por https://.',tierError:'Completa el umbral y los dos precios, o deja los tres vacíos.',copySuccess:'JSON copiado.',copyError:'No se pudo copiar automáticamente; selecciona el JSON y cópialo.',
    },
    en: {
      brand:'Clear tariffs, open community',back:'Back to comparator',eyebrow:'Open contribution · no LuzLibre account',title:'Submit an electricity tariff',lead:'Help keep the comparator useful: enter prices and terms published by the retailer. A person reviews each proposal before it can enter the public dataset.',step1:'1. Fill in tariff details',step2:'2. Download or copy JSON',step3:'3. Send it for review',
      identityTitle:'Tariff identification',identityDesc:'Use the exact product name shown on the official page.',country:'Country / market',type:'Tariff type',fixed:'Fixed price',time:'Time-of-use',indexed:'Indexed',quarterly:'Quarterly review',company:'Retailer',tariffName:'Exact tariff name',source:'Official tariff URL',sourceHint:'Use the official page with prices and terms; no affiliate links.',date:'Date checked',email:'Public customer-service email (optional)',
      priceTitle:'Prices and terms',priceDesc:'Enter prices before taxes. Check the official price page and units.',energyHeading:'Energy · €/kWh',powerHeading:'Power by period',powerUnitLabel:'Source prices in',unitDay:'€/kW/day',unitYear:'€/kW/year',flatHint:'For a single-rate tariff, enter the same price for P1, P2 and P3.',powerHint:'Enter 0 for a period that is not charged. If you select €/kW/year, the form converts it automatically to €/kW/day for the dataset.',lockin:'Lock-in (months)',promo:'Promotion end date (optional)',notes:'Notes and restrictions (optional)',sva:'Includes an add-on service, insurance or bundle',tierSummary:'Does the price depend on annual consumption?',tierHint:'Complete all three fields only when the tariff publishes a threshold and different prices either side of it.',threshold:'Threshold (kWh/year)',underPrice:'Price below threshold (€/kWh)',overPrice:'Price above threshold (€/kWh)',
      privacyTitle:'Important: public tariff information only',privacy:'Do not enter bills, CUPS, customer names, phone numbers or other personal data. This form does not send or store anything on a server: it creates a JSON file on your device. A person checks the source and terms before publication.',generate:'Validate and create JSON proposal',reset:'Clear form',reviewTitle:'What happens next?',review1:'Check that the URL is an official source and prices/units are clear.',review2:'Review terms, date, lock-in, promotions and add-on services.',review3:'Complete proposals may be added to the open dataset; we may ask for clarification if information is missing.',reviewNote:'Submitting does not guarantee publication. Offers without a verifiable source are not accepted. A free GitHub account is required to submit an issue; you can also download the JSON and share it another way.',ready:'Proposal ready',outputTitle:'Review and submit it',outputDesc:'Download the JSON for a copy, then open the GitHub form and paste the content for review.',download:'Download JSON',copy:'Copy JSON',issue:'Open GitHub submission',footer:'LuzLibre is free and open. Proposals are public and reviewed before they are added to the comparator.',invalidSource:'The source must be a secure official URL beginning with https://.',tierError:'Enter the threshold and both prices, or leave all three empty.',copySuccess:'JSON copied.',copyError:'Could not copy automatically; select and copy the JSON.',
    }
  };
  const form = document.getElementById('tariffForm');
  let language = 'es';
  let latestJson = '';
  const $ = id => document.getElementById(id);
  const t = key => I18N[language][key] || I18N.es[key] || key;
  function applyLanguage(lang) {
    language = I18N[lang] ? lang : 'es';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = t(el.dataset.i18n);
      if (value.includes('<')) el.innerHTML = value; else el.textContent = value;
    });
    document.querySelectorAll('.lang-btn').forEach(button => button.classList.toggle('active', button.dataset.lang === language));
  }
  document.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
  $('date').value = new Date().toISOString().slice(0, 10);
  $('promo').min = new Date().toISOString().slice(0, 10);

  function slug(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
  }
  function positiveOrZero(id) { return Number($(id).value); }
  function makeProposal() {
    const threshold = $('threshold').value.trim();
    const under = $('underPrice').value.trim();
    const over = $('overPrice').value.trim();
    if ([threshold, under, over].some(Boolean) && ![threshold, under, over].every(Boolean)) throw new Error(t('tierError'));
    const sourceText = $('source').value.trim();
    let sourceUrl;
    try { sourceUrl = new URL(sourceText); } catch (_) { throw new Error(t('invalidSource')); }
    if (sourceUrl.protocol !== 'https:') throw new Error(t('invalidSource'));
    const company = $('company').value.trim();
    const name = $('tariffName').value.trim();
    const countryCode = $('country').value;
    const powerFactor = $('powerUnit').value === 'year' ? 1 / 365 : 1;
    const tariff = {
      id: `${countryCode.toLowerCase()}-${slug(company)}-${slug(name)}`,
      company,
      name,
      type: $('type').value,
      energy: { P1: positiveOrZero('energyP1'), P2: positiveOrZero('energyP2'), P3: positiveOrZero('energyP3') },
      power: { P1: positiveOrZero('powerP1') * powerFactor, P2: positiveOrZero('powerP2') * powerFactor },
      permanencia_meses: Number($('lockin').value),
      sva_bundle: $('sva').checked,
      promo_until: $('promo').value || null,
      tier_rule: threshold ? { type: 'annual_kwh', lte: Number(threshold), price_lte: Number(under), price_gt: Number(over) } : null,
      source_url: sourceUrl.href,
      extracted_at: $('date').value,
      notes: $('notes').value.trim(),
      email_contact: $('email').value.trim()
    };
    return { country_code: countryCode, proposal: tariff };
  }
  function revealOutput(proposal) {
    latestJson = JSON.stringify(proposal, null, 2);
    $('jsonPreview').textContent = latestJson;
    $('outputTitle').textContent = `${proposal.proposal.company} · ${proposal.proposal.name}`;
    $('outputCard').classList.remove('hidden');
    $('outputCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try { revealOutput(makeProposal()); } catch (error) { window.alert(error.message); }
  });
  form.addEventListener('reset', () => {
    window.setTimeout(() => { $('date').value = new Date().toISOString().slice(0, 10); $('outputCard').classList.add('hidden'); latestJson = ''; }, 0);
  });
  $('downloadBtn').addEventListener('click', () => {
    if (!latestJson) return;
    const blob = new Blob([latestJson + '\n'], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `luzlibre-propuesta-${slug($('company').value)}-${slug($('tariffName').value)}.json`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
  });
  $('copyBtn').addEventListener('click', async () => {
    if (!latestJson) return;
    try { await navigator.clipboard.writeText(latestJson); window.alert(t('copySuccess')); }
    catch (_) { window.alert(t('copyError')); }
  });
  applyLanguage('es');
})();
