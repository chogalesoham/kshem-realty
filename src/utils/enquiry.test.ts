import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND,
  CONFIGURATIONS,
  CONNECTIVITY_POINTS,
  EXTERNAL_AMENITIES,
  GALLERY_ITEMS,
  INTERNAL_SPECS,
  MILESTONES,
} from '../data/kshemData';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  containsPricingFigure,
  normalizeIndianPhone,
  validateEnquiry,
} from './enquiry';

test('normalizeIndianPhone handles +91, 0 prefix, and spaces', () => {
  assert.equal(normalizeIndianPhone('+91 77100 10251'), '7710010251');
  assert.equal(normalizeIndianPhone('07710010251'), '7710010251');
  assert.equal(normalizeIndianPhone('9820123456'), '9820123456');
});

test('validateEnquiry rejects empty name and invalid phone numbers', () => {
  const res = validateEnquiry({
    name: 'A',
    phone: '12345',
    email: 'invalid-email',
    configuration: '',
    message: '',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.email);
  assert.ok(res.errors.configuration);
});

test('validateEnquiry accepts valid Indian mobile inquiry', () => {
  const res = validateEnquiry({
    name: 'Rohan Patil',
    phone: '+91 98201 55443',
    email: 'rohan@example.com',
    configuration: '1 BHK (Type C)',
    message: 'Interested in visiting Wing A.',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('buildWhatsAppEnquiryUrl points to official KSHEM REALTY number with encoded message', () => {
  const url = buildWhatsAppEnquiryUrl({
    name: 'Meera Joshi',
    phone: '9820011223',
    email: 'meera@example.com',
    configuration: '2 BHK (Type B)',
    message: 'Please share the price sheet.',
  });
  assert.ok(url.startsWith(`https://wa.me/${BRAND.whatsappNumber}?text=`));
  assert.ok(url.includes(encodeURIComponent('Meera Joshi')));
  assert.ok(url.includes(encodeURIComponent('2 BHK (Type B)')));
});

test('buildMailtoEnquiryUrl formats subject and body cleanly', () => {
  const url = buildMailtoEnquiryUrl({
    name: 'Amit Deshmukh',
    phone: '9819911223',
    email: '',
    configuration: 'Studio Flat / 1 RK',
    message: '',
  });
  assert.ok(url.startsWith(`mailto:${BRAND.email}?subject=`));
  assert.ok(url.includes(encodeURIComponent('Amit Deshmukh')));
});

test('strict no-pricing policy: public project data contains zero price figures', () => {
  const texts: string[] = [];

  for (const m of MILESTONES) {
    texts.push(m.label, m.detail);
  }
  for (const c of CONFIGURATIONS) {
    texts.push(c.name, c.subtitle, c.wingNote, ...c.highlights, ...c.rooms);
  }
  for (const a of EXTERNAL_AMENITIES) {
    texts.push(a.title, a.description);
  }
  for (const s of INTERNAL_SPECS) {
    texts.push(s.title, ...s.details);
  }
  for (const p of CONNECTIVITY_POINTS) {
    texts.push(p.title, p.detail);
  }
  for (const g of GALLERY_ITEMS) {
    texts.push(g.title, g.subtitle, g.alt);
  }

  for (const line of texts) {
    assert.equal(
      containsPricingFigure(line),
      false,
      `Forbidden pricing text detected: "${line}"`
    );
  }
});

test('containsPricingFigure catches rupee symbols and per-sq-ft rates', () => {
  assert.equal(containsPricingFigure('Starting at ₹17,11,400'), true);
  assert.equal(containsPricingFigure('Rs. 4500 per sq ft'), true);
  assert.equal(containsPricingFigure('Built-up area 550 sq.ft'), false);
});
