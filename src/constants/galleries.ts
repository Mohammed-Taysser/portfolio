import circleActivity from '../assets/images/gallery/circle/activity.webp';
import circleEvents from '../assets/images/gallery/circle/events.webp';
import circleFeed from '../assets/images/gallery/circle/feed.webp';
import circleGroups from '../assets/images/gallery/circle/groups.webp';
import circleMessages from '../assets/images/gallery/circle/messages.webp';
import daftrBarcodeLabels from '../assets/images/gallery/daftr/barcode-labels.webp';
import daftrBookRequest from '../assets/images/gallery/daftr/book-request.webp';
import daftrDashboard from '../assets/images/gallery/daftr/dashboard.webp';
import daftrPermissions from '../assets/images/gallery/daftr/permissions.webp';
import daftrSale from '../assets/images/gallery/daftr/sale.webp';
import shuhnaAdminRoutes from '../assets/images/gallery/shuhna/admin-routes.webp';
import shuhnaDashboard from '../assets/images/gallery/shuhna/dashboard.webp';
import shuhnaLanding from '../assets/images/gallery/shuhna/landing.webp';
import shuhnaOrderTimeline from '../assets/images/gallery/shuhna/order-timeline.webp';
import shuhnaOrders from '../assets/images/gallery/shuhna/orders.webp';
import shuhnaWallet from '../assets/images/gallery/shuhna/wallet.webp';

const CIRCLE_GALLERY: GalleryImage[] = [
	{ src: circleFeed, caption: 'News feed' },
	{ src: circleMessages, caption: 'Direct messages' },
	{ src: circleGroups, caption: 'Groups' },
	{ src: circleEvents, caption: 'Events calendar' },
	{ src: circleActivity, caption: 'Activity' },
];

const DAFTR_GALLERY: GalleryImage[] = [
	{ src: daftrDashboard, caption: 'Dashboard in Arabic' },
	{ src: daftrSale, caption: 'Sale invoice with cost, profit and history' },
	{ src: daftrBarcodeLabels, caption: 'Barcode label printing' },
	{ src: daftrPermissions, caption: 'Role permissions in English' },
	{ src: daftrBookRequest, caption: 'Customer book request' },
];

const SHUHNA_GALLERY: GalleryImage[] = [
	{ src: shuhnaLanding, caption: 'Landing page' },
	{ src: shuhnaDashboard, caption: 'Merchant dashboard' },
	{ src: shuhnaOrders, caption: 'Orders list' },
	{ src: shuhnaOrderTimeline, caption: 'Order timeline' },
	{ src: shuhnaWallet, caption: 'Merchant wallet' },
	{ src: shuhnaAdminRoutes, caption: 'Admin: courier routes' },
];

export { CIRCLE_GALLERY, DAFTR_GALLERY, SHUHNA_GALLERY };
