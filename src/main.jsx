import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, CreditCard, Heart, Menu, Minus, Plus, Search, ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react'
import './style.css'

const CATEGORIES = ['Furniture', 'Lighting', 'Home Accents', 'Tables & Chairs', 'Storage & Seating']
const makeProduct = (id, category, name, price, short, detail = '', imageId = id) => ({ id, category, name, price, short, detail: detail || short, image: `/images/products/product-${String(imageId).padStart(2, '0')}.webp` })
const PRODUCTS = [
  makeProduct(1,'Furniture','Arden Oak Lounge Chair',249,'A quiet place to settle in with a softly tailored seat.'),
  makeProduct(2,'Furniture','Rowan Walnut Coffee Table',179,'A low table with generous surface space and rounded edges.'),
  makeProduct(3,'Furniture','Kiso Writing Desk',229,'A clean-lined work surface with a useful concealed drawer.'),
  makeProduct(4,'Furniture','Alder Textured Accent Chair',249,'A welcoming silhouette for a reading corner or a considered pair.'),
  makeProduct(15,'Furniture','Solace Oak Bedside Table',129,'A compact nightstand with a full-width drawer and open shelf.'),
  makeProduct(16,'Furniture','Cove Bouclé Ottoman',119,'A softly rounded extra seat with a tactile woven finish.'),
  makeProduct(17,'Furniture','Morrow Round Dining Table',499,'A warm gathering point with a steady pedestal base.'),
  makeProduct(18,'Furniture','Linea Walnut Media Console',399,'A low-profile console with ribbed fronts and discreet storage.'),
  makeProduct(19,'Furniture','Rattan Coast Lounge Chair',299,'Natural woven texture meets a supportive, relaxed seat.'),
  makeProduct(20,'Furniture','Mira Two-Seat Settee',699,'A tailored, compact sofa made for slower evenings.'),
  makeProduct(5,'Lighting','Rill Adjustable Table Lamp',79,'An adjustable metal lamp for calm, everyday task lighting.','',54),
  makeProduct(6,'Lighting','Arc Reading Floor Lamp',139,'A slender metal arch brings focused light beside a favourite chair.','',55),
  makeProduct(7,'Lighting','Linen Halo Pendant',89,'A warm, diffused centrepiece for dining and living spaces.'),
  makeProduct(8,'Lighting','Brass Atelier Wall Sconces',99,'A pair of metal sconces with a quiet brushed finish.'),
  makeProduct(21,'Lighting','Task Metal Desk Lamp',69,'An adjustable metal task lamp for a desk or bedside table.','',54),
  makeProduct(22,'Lighting','Noir Arc Floor Light',169,'A slim dark frame and rounded shade give this lamp a clear profile.'),
  makeProduct(23,'Lighting','Paper Moon Pendant',69,'A light, layered shade creates an easy ambient glow.'),
  makeProduct(24,'Lighting','Form Brass Sconce Pair',119,'A considered pair of metal wall lights for a hallway or bedside.'),
  makeProduct(29,'Lighting','Pillar Steel Bedside Lamp',89,'A compact steel task lamp for bedside reading.','',54),
  makeProduct(30,'Lighting','Sora Arch Floor Lamp',179,'An elegant metal arch provides a broad pool of light.','',55),
  makeProduct(9,'Home Accents','Woven Cotton Throw',49,'A soft woven layer with an easy fringe edge.','',57),
  makeProduct(10,'Home Accents','Oat Linen Cushion Covers',59,'A pair of textured covers adds a soft, considered layer.','',58),
  makeProduct(11,'Home Accents','Harbor Wool Blend Throw',69,'A comfortable woven layer for the sofa or reading chair.'),
  makeProduct(12,'Home Accents','Market Woven Basket',39,'A textured catch-all for throws, books and everyday essentials.'),
  makeProduct(13,'Home Accents','Stillwater Textile Wall Hanging',89,'A softly woven wall accent in calm, natural colours.','',59),
  makeProduct(14,'Home Accents','Soft Fabric Storage Basket',49,'A lightweight fabric bin for blankets, toys or laundry.','',60),
  makeProduct(25,'Home Accents','Quilted Floor Cushion',49,'A padded cushion for relaxed floor seating.','',63),
  makeProduct(26,'Home Accents','Cotton Table Runner Set',45,'A fabric runner with coordinating placemats and napkins.','',64),
  makeProduct(27,'Home Accents','Herringbone Wool Throw',69,'A textured weave and soft fringe make a comfortable final layer.'),
  makeProduct(28,'Home Accents','Round Jute Handwoven Rug',249,'A natural woven focal point for a quiet corner or bedside.','',62),
  makeProduct(33,'Tables & Chairs','Linden Upholstered Dining Chair',149,'A softly contoured dining seat with a supportive, relaxed profile.'),
  makeProduct(34,'Tables & Chairs','Marlow Oak Dining Table',499,'A generous six-seat table with clean lines for everyday gathering.'),
  makeProduct(35,'Tables & Chairs','Tide Round Side Table',99,'A compact round top and open base make a handy sofa-side companion.'),
  makeProduct(36,'Tables & Chairs','Haven Woven Dining Bench',199,'An easy dining bench with a woven seat and warm wood frame.'),
  makeProduct(38,'Tables & Chairs','Sora Home Office Desk',249,'A practical desk with drawer storage and a calm, uncluttered form.'),
  makeProduct(39,'Tables & Chairs','Mika Curved Dining Chair',119,'A curved back and padded seat make long dinners comfortable.'),
  makeProduct(41,'Tables & Chairs','Harbor Counter Stool',119,'A cushioned counter-height seat with a supportive foot rail.'),
  makeProduct(43,'Tables & Chairs','Nesting Side Table Set',179,'Two nesting tables offer flexible surfaces for hosting or relaxing.'),
  makeProduct(46,'Tables & Chairs','Riva Pedestal Bistro Table',249,'A round pedestal table suited to a breakfast nook or small dining space.'),
  makeProduct(50,'Tables & Chairs','Pair of Cove Dining Chairs',279,'A coordinated pair of upholstered dining chairs with a simple frame.'),
  makeProduct(37,'Storage & Seating','Northline Open Bookcase',249,'A tall open bookcase for books and everyday objects.'),
  makeProduct(40,'Storage & Seating','Ribbed Entry Console',229,'A slim console with a ribbed front for a considered entryway.'),
  makeProduct(42,'Storage & Seating','Elm Shoe Storage Cabinet',179,'A compact cabinet that helps keep an entryway calm and organised.'),
  makeProduct(44,'Storage & Seating','Low Oak Display Shelves',169,'Open shelves create an easy home for books and collected pieces.'),
  makeProduct(45,'Storage & Seating','Cloud Sculpted Accent Chair',279,'A softly rounded chair that brings a welcoming seat to a quiet corner.'),
  makeProduct(47,'Storage & Seating','Mira Upholstered Bedroom Bench',179,'A comfortable end-of-bed bench with a useful lower rail.'),
  makeProduct(48,'Storage & Seating','Vale Low Wood Dresser',399,'A compact set of drawers for clothing and everyday essentials.','',68),
  makeProduct(49,'Storage & Seating','Toma Compact Writing Desk',229,'A tidy writing desk with a single drawer and generous knee space.'),
  makeProduct(51,'Storage & Seating','Walnut Coffee Table with Shelf',179,'A low rectangular table pairs a warm top with useful open storage.'),
  makeProduct(52,'Storage & Seating','Entry Hall Tree with Bench',299,'A practical entryway piece combining a seat, hooks and lower storage.'),
]

const POLICY = {
  'About Us': [
    ['A home, thoughtfully considered','Ningke Living is a home and everyday living collection from GLOTOP PTE. LTD.. We bring together considered furniture, lighting and home accents for comfortable, personal spaces.'],
    ['Our approach','We focus on useful forms, tactile finishes and pieces that work across the everyday. Product descriptions on this preview are illustrative and should be confirmed against final supplier specifications before sale.'],
    ['Get in touch','For product, order and business enquiries, contact yipingstore@outlook.com. Our business address is Room 902, 9/F, Max Share Centre, 371 King’s Road, North Point, Hong Kong.'],
  ],
  'Shipping Policy': [
    ['Order processing','Orders are reviewed after checkout. Dispatch timing and the available delivery service will be confirmed before payment is accepted. Items may ship separately when they have different fulfilment timelines.'],
    ['Delivery estimates','Delivery dates shown at checkout are estimates and may change due to carrier, customs or destination conditions. Tracking details are sent when a carrier provides them.'],
    ['Duties and taxes','Import duties, local taxes or brokerage fees may be payable by the recipient where applicable. Any amounts collected by the store will be identified before you submit payment.'],
    ['Address changes','Contact us promptly at yipingstore@outlook.com if you need to correct a delivery address. We cannot guarantee changes after an order has been prepared for dispatch.'],
    ['Delivery support','If a parcel is delayed, marked delivered but not received, or arrives damaged, contact us with your order number and relevant photographs so we can review the issue.'],
  ],
  'Returns & Refunds': [
    ['Request a return','Contact yipingstore@outlook.com within 14 calendar days after delivery to request a return. Include your order number, the item and the reason. We will provide return instructions after reviewing the request.'],
    ['Condition and exclusions','Items should be unused, complete and returned with their original packaging where reasonably possible. Custom-made, personalized, perishable, or hygiene-sealed items may be excluded where permitted by law; exclusions will be disclosed before purchase.'],
    ['Return shipping','Unless an item is faulty, damaged or incorrectly supplied, the customer is responsible for return shipping and any applicable duties. Please use a trackable service and keep proof of postage.'],
    ['Refund timing','Approved refunds are issued to the original payment method after the return is received and inspected. Your payment provider may take additional time to post the credit. Shipping fees are refunded when required by law or where the return is due to our error.'],
    ['Faulty or damaged goods','Tell us as soon as practical and provide photographs of the packaging and item. We will offer a remedy in line with applicable consumer law.'],
  ],
  'Cancellation Policy': [
    ['Before dispatch','Contact yipingstore@outlook.com as soon as possible with your order number. We will try to cancel an order that has not entered fulfilment. A cancellation is confirmed only when we reply in writing.'],
    ['After dispatch','An order that has already shipped cannot be stopped as a cancellation. You may request a return under the Returns & Refunds policy, subject to applicable law.'],
    ['Refunds','When a cancellation is accepted, the payment is refunded to the original payment method. Posting time depends on the payment provider.'],
  ],
  'Privacy Policy': [
    ['Information we handle','Information you enter may include contact details, delivery details and order information. Payment credentials should be collected and processed only by the selected payment provider; this preview does not collect card numbers.'],
    ['How information is used','Order and contact details are used to respond to enquiries, fulfil orders, support returns and meet legal obligations. Marketing messages should be sent only with an appropriate consent choice.'],
    ['Sharing','Information may be shared with service providers involved in payment, delivery, hosting or customer support, and with authorities where legally required. We do not sell personal information.'],
    ['Retention and rights','Information is retained only as needed for the purposes above and applicable records requirements. You may request access, correction or deletion by writing to yipingstore@outlook.com, subject to legal obligations.'],
    ['Cookies and contact','A production site should publish its final cookie settings and any analytics providers before launch. Questions about privacy can be sent to yipingstore@outlook.com.'],
  ],
  'DMCA': [
    ['Copyright notices','If you believe material on this site infringes your copyright, send a notice to yipingstore@outlook.com with the work identified, the material and its location, your contact details, a good-faith statement, and a statement that the information is accurate and you are authorized to act.'],
    ['Review and response','We will review sufficiently detailed notices and may remove or restrict access to disputed material while reviewing the claim. A person whose material is removed may contact us with a response identifying the material and explaining the basis for use.'],
    ['Contact','Ningke Living, Room 902, 9/F, Max Share Centre, 371 King’s Road, North Point, Hong Kong. Email: yipingstore@outlook.com.'],
  ],
}

const TERMS = [
  ['1. Agreement','These Terms of Service govern your use of the Ningke Living website and any purchase made through it. By using the site, you agree to these terms and applicable law.'],
  ['2. Business information','The store is operated by GLOTOP PTE. LTD.. Contact: yipingstore@outlook.com. Address: Room 902, 9/F, Max Share Centre, 371 King’s Road, North Point, Hong Kong. Phone: (+1)2176456119. Business registration number has not been supplied.'],
  ['3. Eligibility','You must be legally able to enter into a contract in your jurisdiction to place an order. If you use the site for an organization, you confirm that you can bind it to these terms.'],
  ['4. Product information','We aim to describe products accurately. Photos, dimensions, materials, colour and availability must be checked against the final item details shown at checkout. Natural and screen variations may occur.'],
  ['5. Prices and currency','Prices are displayed in US dollars unless stated otherwise. Taxes, shipping, import duties and other charges will be shown or explained before payment where applicable.'],
  ['6. Orders','Submitting an order is an offer to buy. An order is accepted only when we confirm it. We may decline or cancel an order for a material listing error, unavailable item, suspected fraud or other lawful reason, and will refund any payment taken for an unfulfilled order.'],
  ['7. Payment','Payment is processed through the payment provider presented at checkout. Card details should be entered only on that provider’s secure page. An order is not paid until the provider confirms successful payment.'],
  ['8. Shipping and delivery','Shipping and delivery are subject to the Shipping Policy and the estimate shown at checkout. Risk transfers as required by applicable law.'],
  ['9. Returns and refunds','Return requests, eligibility and refunds are handled under the Returns & Refunds Policy and any rights that cannot be limited by law.'],
  ['10. Cancellations','Cancellation requests are handled under the Cancellation Policy. Contact us promptly; fulfilment may begin soon after an order is placed.'],
  ['11. Promotions','Promotions may have additional terms, eligibility conditions and end dates. If promotional terms conflict with these terms, the promotion terms apply to that offer.'],
  ['12. Intellectual property','Site text, layout, graphics and original brand assets are owned by or licensed to the store unless stated otherwise. You may not reproduce them for commercial use without permission.'],
  ['13. Acceptable use','You must not interfere with site security, submit false information, attempt unauthorized access, introduce malicious code, or use the site in a way that violates law or another person’s rights.'],
  ['14. Third-party services','Payment, delivery and other third-party services may have their own terms and privacy notices. We are not responsible for independent third-party content or services, subject to applicable law.'],
  ['15. Disclaimers','The site is provided as available. Nothing in these terms excludes a guarantee or consumer right that cannot legally be excluded.'],
  ['16. Liability','To the extent permitted by law, liability is limited to direct loss arising from the relevant order. Nothing limits liability that cannot be limited under applicable law, including liability for fraud or personal injury caused by negligence.'],
  ['17. Governing terms and contact','These terms are interpreted under the laws applicable to the transaction, without removing mandatory consumer protections in your place of residence. Contact yipingstore@outlook.com with questions.'],
]

const STORE = {
  currency: 'USD',
  admin: { user: 'admin', password: 'NingkeLiving2026!' },
  getCart: () => JSON.parse(localStorage.getItem('nk-cart') || '[]'),
  setCart: (cart) => localStorage.setItem('nk-cart', JSON.stringify(cart)),
  getOrders: () => JSON.parse(localStorage.getItem('nk-orders') || '[]'),
  getSettings: () => JSON.parse(localStorage.getItem('nk-settings') || '{"paypalUrl":"","cardUrl":""}'),
}
const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
const slug = (value) => value.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-')

function App() {
  const [route, setRoute] = useState(window.location.pathname === '/admin' ? '/admin' : '/')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState(STORE.getCart())
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [product, setProduct] = useState(null)
  const [notice, setNotice] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('paypal')
  const [checkoutFromBuy, setCheckoutFromBuy] = useState(false)
  const [tracking, setTracking] = useState('')

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname + window.location.hash)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => { STORE.setCart(cart) }, [cart])
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(''), 4200)
    return () => clearTimeout(t)
  }, [notice])

  const navigate = (path) => {
    window.history.pushState({}, '', path)
    setRoute(path)
    setProduct(null)
    setCartOpen(false)
    setMobileMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const visibleProducts = useMemo(() => PRODUCTS.filter((p) => (category === 'All' || p.category === category) && (!search || `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()))), [category, search])
  const count = cart.reduce((sum, row) => sum + row.quantity, 0)
  const subtotal = cart.reduce((sum, row) => sum + row.quantity * PRODUCTS.find((p) => p.id === row.id)?.price, 0)
  const addToCart = (item, open = true) => {
    setCart((current) => {
      const found = current.find((row) => row.id === item.id)
      return found ? current.map((row) => row.id === item.id ? { ...row, quantity: row.quantity + 1 } : row) : [...current, { id: item.id, quantity: 1 }]
    })
    if (open) setCartOpen(true)
  }
  const setQty = (id, quantity) => setCart((current) => quantity <= 0 ? current.filter((row) => row.id !== id) : current.map((row) => row.id === id ? { ...row, quantity } : row))
  const buyNow = (item) => {
    setCart([{ id: item.id, quantity: 1 }])
    setCheckoutFromBuy(true)
    navigate('/checkout')
  }
  const beginCheckout = () => { setCheckoutFromBuy(false); navigate('/checkout') }

  const submitOrder = (event) => {
    event.preventDefault()
    const settings = STORE.getSettings()
    const url = paymentMethod === 'paypal' ? settings.paypalUrl : settings.cardUrl
    if (!url) {
      setNotice(`Payment is not connected yet. Add the ${paymentMethod === 'paypal' ? 'PayPal' : 'card checkout'} URL in the admin settings.`)
      return
    }
    const form = new FormData(event.currentTarget)
    const orderId = `NK-${Date.now().toString().slice(-8)}`
    const order = { id: orderId, createdAt: new Date().toISOString(), total: subtotal, status: 'Awaiting payment', method: paymentMethod, email: form.get('email'), items: cart.map((row) => ({ ...row, name: PRODUCTS.find((p) => p.id === row.id)?.name })) }
    localStorage.setItem('nk-orders', JSON.stringify([order, ...STORE.getOrders()]))
    const target = new URL(url)
    target.searchParams.set('order_id', orderId)
    target.searchParams.set('amount', subtotal.toFixed(2))
    target.searchParams.set('currency', 'USD')
    window.location.assign(target.toString())
  }

  const activateCategory = (value) => { setCategory(value); navigate('/#shop'); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }) }

  if (route.startsWith('/admin')) return <Admin navigate={navigate} />

  const pageKey = decodeURIComponent(route.split('#')[1] || '').replace(/^\//, '')
  if (route === '/checkout') return <><Header {...{ navigate, count, search, setSearch, setCartOpen, setMobileMenu, mobileMenu, activateCategory }} /><Checkout {...{ cart, subtotal, setQty, beginCheckout, paymentMethod, setPaymentMethod, submitOrder, navigate, checkoutFromBuy }} /><Footer navigate={navigate} /><CartDrawer {...{ open: cartOpen, setCartOpen, cart, subtotal, setQty, navigate: beginCheckout }} /><Toast text={notice} /></>
  if (pageKey === 'tracking') return <><Header {...{ navigate, count, search, setSearch, setCartOpen, setMobileMenu, mobileMenu, activateCategory }} /><main className="policy-page"><p className="eyebrow">ORDER SUPPORT</p><h1>Track an order</h1><p className="policy-intro">Enter the order number shown in your confirmation. Tracking is available for orders placed on this browser.</p><form className="track-form" onSubmit={(e) => { e.preventDefault(); const order = STORE.getOrders().find((o) => o.id.toLowerCase() === tracking.trim().toLowerCase()); setNotice(order ? `${order.id} — ${order.status}` : 'We could not find that order in this browser. Email yipingstore@outlook.com for help.') }}><input value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="e.g. NK-12345678" aria-label="Order number" /><button className="button button-dark">Find order</button></form>{notice && <p className="track-result">{notice}</p>}</main><Footer navigate={navigate} /><Toast text={notice} /></>
  if (POLICY[pageKey] || pageKey === 'Terms of Service') return <><Header {...{ navigate, count, search, setSearch, setCartOpen, setMobileMenu, mobileMenu, activateCategory }} /><PolicyPage title={pageKey} sections={pageKey === 'Terms of Service' ? TERMS : POLICY[pageKey]} /><Footer navigate={navigate} /><Toast text={notice} /></>

  return <>
    <div className="announcement">Thoughtful pieces for everyday living <span>•</span> Worldwide delivery options at checkout</div>
    <Header {...{ navigate, count, search, setSearch, setCartOpen, setMobileMenu, mobileMenu, activateCategory }} />
    <main>
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">THE NINGKE LIVING COLLECTION</p><h1>Make room for<br />what feels like home.</h1><p className="hero-description">Furniture, lighting and everyday details with a little more thought in every line.</p><button className="button button-dark" onClick={() => activateCategory('All')}>Explore the collection <ArrowRight size={16} /></button><div className="hero-note"><span className="note-mark">N</span><span>Considered forms.<br />Made for daily living.</span></div></div>
        <div className="hero-art"><img src="/images/products/product-01.webp" alt="Oak lounge chair in soft natural light" /><div className="hero-caption"><span>01 / LIVING ROOM</span><strong>Natural forms, lasting comfort</strong></div><span className="hero-seal">ROOM<br />TO LIVE</span></div>
      </section>
      <section className="value-strip" aria-label="Store benefits"><div><Truck /><span>Delivery options at checkout</span></div><div><ShieldCheck /><span>Secure provider checkout</span></div><div><Heart /><span>Thoughtfully selected pieces</span></div></section>
      <section className="collection-section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">SHOP THE COLLECTION</p><h2>Pieces to live with</h2></div><p>Quiet materials, useful details and easy shapes for the spaces you come back to.</p></div>
        <div className="collection-tools"><div className="category-tabs">{['All', ...CATEGORIES].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-box"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find a piece" /><button aria-label="Clear search" onClick={() => setSearch('')}><X size={14} /></button></label></div>
        <div className="product-grid">{visibleProducts.map((item, index) => <ProductCard key={`${item.id}-${index}`} item={item} onAdd={() => addToCart(item)} onBuy={() => buyNow(item)} onView={() => setProduct(item)} />)}</div>
        {!visibleProducts.length && <div className="empty-state">No pieces found. Try a different search.</div>}
      </section>
      <section className="editorial"><img src="/images/products/product-19.webp" alt="Woven lounge chair with natural textures" /><div><p className="eyebrow">A SLOWER KIND OF SPACE</p><h2>Less noise.<br />More living.</h2><p>Bring together a few good things: a comfortable seat, warm light, and room to pause between the day’s moments.</p><button className="text-link" onClick={() => activateCategory('Furniture')}>Shop furniture <ArrowRight size={15} /></button></div></section>
      <section className="newsletter"><p className="eyebrow">A NOTE FROM NINGKE</p><h2>Useful ideas for a more considered home.</h2><p>Occasional collection notes and new arrivals, sent with care.</p><form onSubmit={(e) => { e.preventDefault(); setNotice('Thank you. Newsletter sign-up is saved for this preview.'); e.currentTarget.reset() }}><input type="email" required placeholder="Email address" aria-label="Email address" /><button className="button button-light">Sign up</button></form><small>By signing up, you agree to receive store updates. You can unsubscribe at any time.</small></section>
    </main>
    <Footer navigate={navigate} />
    <CartDrawer {...{ open: cartOpen, setCartOpen, cart, subtotal, setQty, navigate: beginCheckout }} />
    {product && <ProductModal item={product} onClose={() => setProduct(null)} onAdd={() => { setProduct(null); addToCart(product) }} onBuy={() => buyNow(product)} />}
    <Toast text={notice} />
  </>
}

function Header({ navigate, count, search, setSearch, setCartOpen, setMobileMenu, mobileMenu, activateCategory }) {
  return <header className="site-header"><button className="mobile-menu" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu /></button><button className="wordmark" onClick={() => navigate('/')}>NINGKE<span> LIVING</span></button><nav className={mobileMenu ? 'main-nav open' : 'main-nav'}><button onClick={() => navigate('/')}>Home</button>{CATEGORIES.map((c) => <button key={c} onClick={() => activateCategory(c)}>{c}</button>)}<button onClick={() => navigate('/#about')}>Our story</button></nav><div className="header-actions"><label className="header-search"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} onFocus={() => { if (window.location.pathname !== '/') navigate('/') }} placeholder="Search" aria-label="Search products" /></label><button className="bag-button" aria-label={`Shopping bag with ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Bag</span>{count > 0 && <b>{count}</b>}</button></div></header>
}

function ProductCard({ item, onAdd, onBuy, onView }) {
  return <article className="product-card"><button className="product-image" onClick={onView} aria-label={`View ${item.name}`}><img loading="lazy" src={item.image} alt={item.name} /><span className="quick-view">Quick view <ArrowRight size={13} /></span></button><div className="product-info"><div className="product-title-line"><button onClick={onView} className="product-name">{item.name}</button><span className="product-price">{money(item.price)}</span></div><p>{item.category} · {item.short}</p><div className="product-buttons"><button className="button-add" onClick={onAdd}><Plus size={14} /> Add to Cart</button><button className="button-buy" onClick={onBuy}>Buy Now <span>{money(item.price)}</span></button></div></div></article>
}

function ProductModal({ item, onClose, onAdd, onBuy }) {
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="product-modal" onMouseDown={(e) => e.stopPropagation()}><button className="icon-button modal-close" aria-label="Close product details" onClick={onClose}><X /></button><img src={item.image} alt={item.name} /><div className="modal-copy"><p className="eyebrow">{item.category.toUpperCase()}</p><h2>{item.name}</h2><strong>{money(item.price)}</strong><p>{item.detail}</p><p className="modal-meta">A considered piece for a home that feels like yours. Final specifications and delivery estimate are shown before payment.</p><button className="button button-outline" onClick={onAdd}><Plus size={15} /> Add to Cart</button><button className="button button-dark" onClick={onBuy}>Buy Now — {money(item.price)} <ArrowRight size={15} /></button><div className="modal-payment"><span>Payment options</span><PaymentLogos /></div></div></div></div>
}

function PaymentLogos() { return <div className="payment-logos"><span className="paypal-logo">PayPal</span><span className="visa-logo">VISA</span><span className="card-logo"><CreditCard size={18} /> Card</span></div> }

function CartDrawer({ open, setCartOpen, cart, subtotal, setQty, navigate }) {
  if (!open) return null
  const rows = cart.map((row) => ({ ...row, item: PRODUCTS.find((p) => p.id === row.id) })).filter((row) => row.item)
  return <div className="drawer-shade" onMouseDown={() => setCartOpen(false)}><aside className="cart-drawer" onMouseDown={(e) => e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({cart.reduce((n, row) => n + row.quantity, 0)})</span></h2></div><button className="icon-button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X /></button></div>{!rows.length ? <div className="cart-empty"><ShoppingBag size={32} /><p>Your bag is ready for something considered.</p><button className="text-link" onClick={() => setCartOpen(false)}>Continue browsing <ArrowRight size={14} /></button></div> : <><div className="cart-lines">{rows.map(({ item, quantity }) => <div className="cart-line" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-line-copy"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQty(item.id, quantity - 1)}><Minus size={13} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQty(item.id, quantity + 1)}><Plus size={13} /></button></div></div><b>{money(item.price * quantity)}</b></div>)}</div><div className="cart-bottom"><div className="subtotal-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping, taxes and import duties are calculated at checkout.</p><button className="button button-dark full-width" onClick={navigate}>Continue to checkout <ArrowRight size={16} /></button><button className="continue-link" onClick={() => setCartOpen(false)}>Continue shopping</button></div></>}</aside></div>
}

function Checkout({ cart, subtotal, setQty, beginCheckout, paymentMethod, setPaymentMethod, submitOrder, navigate }) {
  const rows = cart.map((row) => ({ ...row, item: PRODUCTS.find((p) => p.id === row.id) })).filter((row) => row.item)
  return <main className="checkout-page"><div className="checkout-top"><button className="text-link" onClick={() => navigate('/') }><ChevronLeft size={16} /> Continue shopping</button><p className="eyebrow">SECURE CHECKOUT</p><h1>Complete your order</h1><p>Delivery details first. Payment is securely completed through your selected provider.</p></div>{!rows.length ? <div className="empty-state checkout-empty">Your bag is empty. <button className="text-link" onClick={() => navigate('/')}>Explore the collection <ArrowRight size={14} /></button></div> : <form className="checkout-layout" onSubmit={submitOrder}><section className="checkout-form"><div className="form-panel"><div className="form-panel-heading"><span>01</span><div><h2>Contact & delivery</h2><p>We’ll use these details for order updates.</p></div></div><div className="form-grid"><label className="span-two">Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>First name<input name="firstName" autoComplete="given-name" required /></label><label>Last name<input name="lastName" autoComplete="family-name" required /></label><label className="span-two">Street address<input name="address" autoComplete="street-address" required /></label><label>City<input name="city" autoComplete="address-level2" required /></label><label>Postal code<input name="postal" autoComplete="postal-code" required /></label><label>Country / region<select name="country" autoComplete="country-name" required defaultValue=""><option value="" disabled>Select a country</option>{['United States','United Kingdom','Hong Kong','Canada','Australia','Singapore','Germany','France','Japan','Other'].map((c) => <option key={c}>{c}</option>)}</select></label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label></div></div><div className="form-panel"><div className="form-panel-heading"><span>02</span><div><h2>Choose payment</h2><p>You will continue to your payment provider.</p></div></div><div className="payment-choices"><label className={paymentMethod === 'paypal' ? 'payment-choice chosen' : 'payment-choice'}><input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} /><span>PayPal</span><span className="paypal-logo">PayPal</span></label><label className={paymentMethod === 'visa' ? 'payment-choice chosen' : 'payment-choice'}><input type="radio" name="payment" value="visa" checked={paymentMethod === 'visa'} onChange={() => setPaymentMethod('visa')} /><span>Visa</span><span className="visa-logo">VISA</span></label><label className={paymentMethod === 'card' ? 'payment-choice chosen' : 'payment-choice'}><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /><span>Credit / debit card</span><CreditCard size={20} /></label></div><p className="secure-note"><ShieldCheck size={16} /> Card information is entered on the provider’s secure checkout page.</p></div><button className="button button-dark full-width submit-order">Continue to payment <ArrowRight size={16} /></button><p className="checkout-legal">By continuing, you agree to the <a href="/terms-of-service" onClick={(e) => { e.preventDefault(); navigate('/#/Terms of Service') }}>Terms of Service</a> and acknowledge the <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); navigate('/#/Privacy Policy') }}>Privacy Policy</a>.</p></section><aside className="checkout-summary"><h2>Order summary</h2><div className="summary-items">{rows.map(({ item, quantity }) => <div className="summary-item" key={item.id}><img src={item.image} alt={item.name} /><div><strong>{item.name}</strong><span>Qty {quantity}</span></div><b>{money(item.price * quantity)}</b></div>)}</div><div className="subtotal-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="subtotal-row"><span>Shipping</span><span>Calculated before payment</span></div><div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div><PaymentLogos /><p className="summary-fine">Shipping and any applicable tax will be confirmed before the payment is submitted.</p></aside></form>}</main>
}

function PolicyPage({ title, sections }) {
  return <main className="policy-page"><p className="eyebrow">NINGKE LIVING · CUSTOMER INFORMATION</p><h1>{title}</h1><p className="policy-intro">Please read the information below. If you have a question, contact <a href="mailto:yipingstore@outlook.com">yipingstore@outlook.com</a>.</p><div className="policy-layout"><aside className="policy-index"><span>ON THIS PAGE</span>{sections.map(([heading]) => <a key={heading} href={`#${slug(heading)}`}>{heading}</a>)}</aside><div className="policy-content">{sections.map(([heading, text]) => <section key={heading} id={slug(heading)}><h2>{heading}</h2><p>{text}</p></section>)}</div></div></main>
}

function Footer({ navigate }) {
  const go = (page) => navigate(`/#/${page}`)
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><button className="wordmark footer-wordmark" onClick={() => navigate('/')}>NINGKE<span> LIVING</span></button><p>GLOTOP PTE. LTD.</p><a href="mailto:yipingstore@outlook.com">yipingstore@outlook.com</a><a href="tel:+12176456119">(+1)2176456119</a><div className="footer-address">3 GAMBAS CRESCENT, #04-01,<br />NORDCOM ONE,<br />SINGAPORE 757088</div></div><div className="footer-column"><h3>Shop</h3>{CATEGORIES.map((c) => <button key={c} onClick={() => { navigate('/#shop'); setTimeout(() => document.getElementById('shop')?.scrollIntoView({ behavior:'smooth' }), 40) }}>{c}</button>)}</div><div className="footer-column"><h3>Help & orders</h3>{['About Us','Shipping Policy','Track an order','Returns & Refunds','Cancellation Policy'].map((p) => <button key={p} onClick={() => go(p === 'Track an order' ? 'tracking' : p)}>{p}</button>)}</div><div className="footer-column"><h3>Policies</h3>{['Terms of Service','Privacy Policy','DMCA'].map((p) => <button key={p} onClick={() => go(p)}>{p}</button>)}<div className="footer-reg">Business registration number: pending verification</div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GLOTOP PTE. LTD.</span><span>Currency: USD <ChevronDown size={13} /></span><span>Payments <PaymentLogos /></span></div></footer>
}

function Toast({ text }) { return text ? <div className="toast" role="status"><Check size={17} />{text}</div> : null }

function Admin({ navigate }) {
  const [loggedIn, setLoggedIn] = useState(sessionStorage.getItem('nk-admin-session') === 'yes')
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [tab, setTab] = useState('Overview')
  const [settings, setSettings] = useState(STORE.getSettings())
  const [orders, setOrders] = useState(STORE.getOrders())
  const [saved, setSaved] = useState(false)
  const doLogin = (e) => { e.preventDefault(); if (user === STORE.admin.user && password === STORE.admin.password) { sessionStorage.setItem('nk-admin-session', 'yes'); setLoggedIn(true) } else setSaved('The username or password is incorrect.') }
  if (!loggedIn) return <main className="admin-login"><button className="wordmark" onClick={() => navigate('/')}>NINGKE<span> LIVING</span></button><div className="login-card"><p className="eyebrow">STORE ADMINISTRATION</p><h1>Welcome back</h1><p>Sign in to view local preview orders and payment link settings.</p><form onSubmit={doLogin}><label>Username<input value={user} onChange={(e) => setUser(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>{typeof saved === 'string' && <p className="form-error">{saved}</p>}<button className="button button-dark full-width">Sign in</button></form><small>This is a local preview administration screen. It is not a secured production backend.</small></div><button className="text-link back-home" onClick={() => navigate('/')}>Return to storefront <ArrowRight size={14} /></button></main>
  return <main className="admin-shell"><aside className="admin-side"><button className="wordmark" onClick={() => navigate('/')}>NINGKE<span> LIVING</span></button><p className="admin-label">STORE MANAGEMENT</p>{['Overview','Products','Orders','Payment setup','Store information'].map((item) => <button key={item} className={tab === item ? 'selected' : ''} onClick={() => { setTab(item); setSaved(false) }}>{item}</button>)}<button className="admin-view" onClick={() => navigate('/')}>View storefront <ArrowRight size={14} /></button><button className="admin-logout" onClick={() => { sessionStorage.removeItem('nk-admin-session'); setLoggedIn(false) }}>Sign out</button></aside><section className="admin-content"><div className="admin-content-head"><div><p className="eyebrow">NINGKE LIVING · PREVIEW MODE</p><h1>{tab}</h1></div><span className="preview-badge">LOCAL PREVIEW</span></div>{tab === 'Overview' && <><div className="admin-stat-grid"><div><span>Total products</span><strong>{PRODUCTS.length}</strong><small>Across {CATEGORIES.length} categories</small></div><div><span>Preview orders</span><strong>{orders.length}</strong><small>Saved in this browser</small></div><div><span>Payment links</span><strong>{(settings.paypalUrl ? 1 : 0) + (settings.cardUrl ? 1 : 0)} / 2</strong><small>PayPal and card provider</small></div></div><div className="admin-panel"><h2>Recent orders</h2><OrderTable orders={orders.slice(0, 5)} /></div><div className="admin-note"><ShieldCheck size={18} /><p>Admin data and orders are currently stored in this browser. Connect a secure backend before using this store for live customer orders.</p></div></>}{tab === 'Products' && <div className="admin-panel"><div className="admin-list-head"><h2>Product catalog</h2><span>{PRODUCTS.length} products</span></div>{PRODUCTS.map((item, i) => <div className="admin-product-row" key={`${item.id}-${i}`}><img src={item.image} alt="" /><span>{item.name}<small>{item.category}</small></span><b>{money(item.price)}</b><span className="inventory-label">Preview item</span></div>)}</div>}{tab === 'Orders' && <div className="admin-panel"><h2>Customer orders</h2><p className="admin-help">Orders created in this browser appear here. Production orders need a server-side database.</p><OrderTable orders={orders} /><button className="button button-outline clear-orders" onClick={() => { localStorage.removeItem('nk-orders'); setOrders([]) }}>Clear preview orders</button></div>}{tab === 'Payment setup' && <form className="admin-panel admin-settings" onSubmit={(e) => { e.preventDefault(); localStorage.setItem('nk-settings', JSON.stringify(settings)); setSaved('Payment links saved for this browser.') }}><h2>Hosted checkout links</h2><p className="admin-help">Add payment links from your merchant account. The checkout forwards the order ID, amount and currency as URL parameters. Confirm your provider supports these fields before accepting live orders.</p><label>PayPal checkout URL<input type="url" value={settings.paypalUrl} onChange={(e) => setSettings({ ...settings, paypalUrl: e.target.value })} placeholder="https://www.paypal.com/..." /></label><label>Visa / card provider checkout URL<input type="url" value={settings.cardUrl} onChange={(e) => setSettings({ ...settings, cardUrl: e.target.value })} placeholder="https://checkout.stripe.com/..." /></label><button className="button button-dark">Save payment links</button>{saved && <p className="saved-message"><Check size={15} /> {saved}</p>}<div className="admin-note"><ShieldCheck size={18} /><p>Never enter card numbers or secret API keys here. Full payment processing requires a server integration and private credentials.</p></div></form>}{tab === 'Store information' && <div className="admin-panel store-details"><h2>Store contact and legal details</h2><p><strong>Company</strong><span>GLOTOP PTE. LTD.</span></p><p><strong>Email</strong><a href="mailto:yipingstore@outlook.com">yipingstore@outlook.com</a></p><p><strong>Address</strong><span>3 GAMBAS CRESCENT, #04-01, NORDCOM ONE, SINGAPORE 757088</span></p><p><strong>Business registration number</strong><span>Pending verification — not supplied</span></p><p><strong>Phone</strong><a href="tel:+12176456119">(+1)2176456119</a></p><p className="admin-help">Replace the pending and missing details with the verified legal entity information before publishing.</p></div>}</section></main>
}

function OrderTable({ orders }) { return !orders.length ? <div className="orders-empty">No orders yet.</div> : <div className="order-table-wrap"><table className="order-table"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>{orders.map((o) => <tr key={o.id}><td>{o.id}</td><td>{new Date(o.createdAt).toLocaleDateString()}</td><td>{o.items?.length || 0}</td><td>{money(o.total)}</td><td>{o.method}</td><td>{o.status}</td></tr>)}</tbody></table></div> }

createRoot(document.getElementById('root')).render(<App />)
