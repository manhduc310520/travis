// AppShell: the FABi CMS frame every template page sits in (split out of the Dashboard, user 2026-10-13; reworked
// 2026-10-21 after the reference app, approved for every page). Desktop and tablet: one dark frame (the underlying
// library's original dark) holds the side menu: logo and search (⌘ K / Ctrl K → SearchModal, centred) on top, the
// menu and the "Mở rộng" group, "Thu gọn", then the account (AI and language in its menu) and notifications. The page
// sits in a 16px-rounded panel 4px inside the frame and scrolls inside it, with a floating scrollbar and a soft fade
// at the bottom (OverlayScroll). The side menu collapses to icons below lg (992). Phones (< md 768): a dark header
// (menu button, logo, search, notifications, account) and the menu in a Drawer. Vietnamese locale for the app.
import React, { useContext, useEffect, useState } from 'react';
import 'dayjs/locale/vi';
import {
  Avatar,
  Badge,
  Button,
  ConfigProvider,
  Drawer,
  Dropdown,
  Flex,
  Grid,
  Input,
  Layout,
  Menu,
  SearchModal,
  Typography,
  theme,
} from '@fabi/ui';
import type { MenuProps, SearchModalGroup, SearchModalItem } from '@fabi/ui';
import viVN from '@fabi/ui/locale/vi_VN';
import {
  Bell02Line,
  Building02Line,
  Building02Solid,
  CheckCircleBrokenLine,
  CheckCircleBrokenSolid,
  ChevronDownLine,
  Cube01Line,
  ChevronLeftDoubleLine,
  ChevronRightDoubleLine,
  File06Line,
  File06Solid,
  FileSearch02Line,
  FileSearch02Solid,
  Grid01Line,
  Menu01Line,
  Grid01Solid,
  Home03Line,
  Home03Solid,
  LayoutAlt03Line,
  LayoutAlt03Solid,
  LogOut01Line,
  Mail01Line,
  Mail01Solid,
  Monitor03Line,
  Monitor03Solid,
  PieChart04Line,
  PieChart04Solid,
  PrinterLine,
  PrinterSolid,
  SearchSmLine,
  Settings01Line,
  ShoppingCart01Line,
  ShoppingCart01Solid,
  Tag03Line,
  Tag03Solid,
  User01Line,
  Users01Line,
  Users01Solid,
} from '@fabi/ui/fabi-icons';
import { AiIcon, FlagVietnam, LogoMark, LogoWordmark } from './artwork';
import OverlayScroll from './OverlayScroll';

const { Header } = Layout;

/** Search shortcut hint: ⌘ K on a Mac, Ctrl K elsewhere */
const isMac = typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform);
const shortcut = isMac ? '⌘ K' : 'Ctrl K';

// Icons as in the design's menu: line when idle, the solid twin when selected
// children: a submenu (no icons, indented); the parent shows its solid icon while one of them is selected
const NAV: { key: string; label: string; icon: React.ReactNode; activeIcon: React.ReactNode; children?: { key: string; label: string }[] }[] = [
  { key: 'home', label: 'Trang chủ', icon: <Home03Line />, activeIcon: <Home03Solid /> },
  {
    key: 'restaurants',
    label: 'Nhà hàng',
    icon: <Building02Line />,
    activeIcon: <Building02Solid />,
    children: [
      { key: 'restaurant-list', label: 'Danh sách nhà hàng' },
      { key: 'payment-methods', label: 'Phương thức thanh toán' },
      { key: 'order-sources', label: 'Nguồn đơn hàng' },
      { key: 'printers', label: 'Vị trí máy in' },
      { key: 'areas', label: 'Khu vực' },
      { key: 'tables', label: 'Quản lý bàn' },
      { key: 'floor-plan', label: 'Sơ đồ bàn' },
      { key: 'receipt-templates', label: 'Mẫu hoá đơn' },
      { key: 'momo', label: 'Merchant Momo' },
      { key: 'pos-links', label: 'Liên kết điểm bán hàng' },
    ],
  },
  { key: 'menu', label: 'Thực đơn', icon: <LayoutAlt03Line />, activeIcon: <LayoutAlt03Solid /> },
  { key: 'promotions', label: 'Chương trình', icon: <Tag03Line />, activeIcon: <Tag03Solid /> },
  { key: 'devices', label: 'Thiết bị', icon: <PrinterLine />, activeIcon: <PrinterSolid /> },
  { key: 'staff', label: 'Nhân viên', icon: <Users01Line />, activeIcon: <Users01Solid /> },
  { key: 'reports', label: 'Báo cáo', icon: <PieChart04Line />, activeIcon: <PieChart04Solid /> },
  { key: 'apps', label: 'Ứng dụng', icon: <Grid01Line />, activeIcon: <Grid01Solid /> },
  { key: 'marketplace', label: 'Marketplace', icon: <ShoppingCart01Line />, activeIcon: <ShoppingCart01Solid /> },
  { key: 'accounting', label: 'Kế toán vo', icon: <FileSearch02Line />, activeIcon: <FileSearch02Solid /> },
  { key: 'timesheet', label: 'Chấm công, lương', icon: <CheckCircleBrokenLine />, activeIcon: <CheckCircleBrokenSolid /> },
  { key: 'channels', label: 'Nhận đơn đa kênh', icon: <Monitor03Line />, activeIcon: <Monitor03Solid /> },
  { key: 'support', label: 'Góp ý hỗ trợ', icon: <Mail01Line />, activeIcon: <Mail01Solid /> },
  { key: 'einvoice', label: 'Hoá đơn điện tử', icon: <File06Line />, activeIcon: <File06Solid /> },
];

// 'inset' side menu: the "Mở rộng" group (user 2026-10-21, as the reference's "Sales channels" / the old app's list):
// a title that only labels the group (no arrow, not clickable: a Menu item group), then the connected apps. One
// sample icon for every app until each has its own mark.
const EXTENSIONS = [
  'iPOS CRM', 'Heo Vàng', 'iPOS CallCenter', 'MoMo', 'VNPAY-QR', 'GrabExpress', 'Hoá đơn điện tử Misa Me-Invoice',
  'Hoá đơn điện tử Viettel S-Invoice', 'Ahamove', 'Hoá đơn điện tử M-Invoice', 'iPOS Booking', 'Hoá đơn điện tử iPOS-Invoice',
  'iPOS HRM', 'iPOS Inventory',
];
const EXTENSION_ITEMS: NonNullable<MenuProps['items']> = [
  { type: 'group', key: 'extensions', label: 'Mở rộng', children: EXTENSIONS.map((label, i) => ({ key: `ext-${i}`, label, icon: <Cube01Line /> })) },
];

// what the header search finds: the app's features, grouped by where they live (demo data)
const SEARCH_GROUPS: SearchModalGroup[] = [
  { key: 'restaurants', path: ['Nhà hàng', 'Danh sách nhà hàng'], items: [
    { key: 'restaurant-add', label: 'Thêm nhà hàng' },
    { key: 'restaurant-info', label: 'Thông tin nhà hàng' },
    { key: 'restaurant-tables', label: 'Khu vực và bàn', keywords: 'sơ đồ bàn' },
  ] },
  { key: 'products', path: ['Thực đơn', 'Sản phẩm'], items: [
    { key: 'product-list', label: 'Danh sách sản phẩm', keywords: 'món ăn, đồ uống' },
    { key: 'product-add', label: 'Thêm sản phẩm', keywords: 'món mới' },
    { key: 'product-groups', label: 'Nhóm sản phẩm', keywords: 'danh mục' },
    { key: 'product-combos', label: 'Combo' },
  ] },
  { key: 'promotions', path: ['Chương trình', 'Khuyến mại'], items: [
    { key: 'promotion-add', label: 'Tạo chương trình khuyến mại' },
    { key: 'promotion-codes', label: 'Mã giảm giá', keywords: 'voucher, coupon' },
  ] },
  { key: 'reports', path: ['Báo cáo', 'Doanh thu'], items: [
    { key: 'report-daily', label: 'Doanh thu theo ngày' },
    { key: 'report-products', label: 'Doanh thu theo sản phẩm' },
    { key: 'report-profit', label: 'Báo cáo lãi lỗ tháng' },
  ] },
  { key: 'staff', path: ['Nhân viên'], items: [
    { key: 'staff-list', label: 'Danh sách nhân viên' },
    { key: 'staff-roles', label: 'Phân quyền' },
    { key: 'staff-timesheet', label: 'Chấm công, lương' },
  ] },
  { key: 'einvoice', path: ['Hoá đơn điện tử'], items: [
    { key: 'einvoice-list', label: 'Danh sách hoá đơn' },
    { key: 'einvoice-settings', label: 'Cấu hình hoá đơn điện tử' },
  ] },
  { key: 'account', path: ['Tài khoản'], items: [
    { key: 'account-settings', label: 'Tài khoản và cài đặt' },
    { key: 'account-profile', label: 'Thông tin cá nhân' },
    { key: 'account-payment', label: 'Phương thức thanh toán' },
    { key: 'account-security', label: 'Bảo mật tài khoản' },
    { key: 'account-transactions', label: 'Lịch sử giao dịch' },
    { key: 'account-support', label: 'Hỗ trợ khách hàng' },
  ] },
];
const SEARCH_ITEMS = SEARCH_GROUPS.flatMap((g) => g.items);
const SEARCH_HISTORY: SearchModalItem[] = ['account-settings', 'account-profile', 'account-payment', 'account-support', 'report-daily', 'product-list']
  .flatMap((key) => SEARCH_ITEMS.filter((item) => item.key === key));

// phones: the AI assistant and the language sit at the top of the account menu instead of the header
const COMPACT_ITEMS: NonNullable<MenuProps['items']> = [
  { key: 'ai', icon: <AiIcon />, label: 'Trợ lý AI' },
  // the language's own name only (user 2026-10-21), the flag says what the item is
  { key: 'language', icon: <FlagVietnam />, label: 'Tiếng Việt' },
  { type: 'divider' },
];

const accountItems: NonNullable<MenuProps['items']> = [
  { key: 'profile', icon: <User01Line />, label: 'Tài khoản' },
  { key: 'settings', icon: <Settings01Line />, label: 'Cài đặt' },
  { type: 'divider' },
  { key: 'logout', icon: <LogOut01Line />, label: 'Đăng xuất' },
];

/** Phone header actions on the dark frame (the dark theme): search, notifications, account (AI and language in its
 *  menu, which takes the page's mode) */
const HeaderActions: React.FC<{ onSearch: () => void; menuAlgorithm: unknown }> = ({ onSearch, menuAlgorithm }) => (
  <Flex align="center" gap="small" justify="flex-end" style={{ flex: 'none' }}>
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
      <Button type="text" shape="circle" icon={<SearchSmLine />} aria-label="Tìm kiếm" aria-haspopup="dialog" onClick={onSearch} />
      <Badge count={3} size="small">
        <Button type="text" shape="circle" icon={<Bell02Line />} aria-label="Thông báo, 3 mới" />
      </Badge>
    </ConfigProvider>
    <Dropdown
      menu={{ items: [...COMPACT_ITEMS, ...accountItems] }}
      placement="bottomRight"
      trigger={['click']}
      popupRender={(menu) => <ConfigProvider theme={{ algorithm: menuAlgorithm as never }}>{menu}</ConfigProvider>}
    >
      <span>
        <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
          <Button type="text" aria-label="Tài khoản: Chanh dev">
            <Flex align="center" gap="small">
              <Avatar size="small" icon={<User01Line />} />
              <ChevronDownLine />
            </Flex>
          </Button>
        </ConfigProvider>
      </span>
    </Dropdown>
  </Flex>
);

/** Phones (< md 768), right on the first render (useBreakpoint is empty then): pages switch layouts with it */
export function useIsPhone() {
  const { token } = theme.useToken();
  const screens = Grid.useBreakpoint();
  const [phoneAtMount] = useState(() => typeof window !== 'undefined' && window.matchMedia(`(max-width: ${token.screenMD - 0.02}px)`).matches);
  return screens.md === undefined ? phoneAtMount : !screens.md;
}

export interface AppShellProps {
  /** Menu key of the current page (e.g. 'home', 'menu', 'restaurants') */
  selected?: string;
  children: React.ReactNode;
}

/** The element the page scrolls in (the panel; phones: none, the window), for blocks that measure the visible
 *  height (FillHeight) */
export const APP_SCROLL_ATTR = 'data-app-scroll';

// frame colour: the underlying library's original dark (Layout's default siderBg / headerBg), user 2026-10-21:
// black instead of the brand gradient. The brand stays on actions, links and the selected states inside the page.
const FRAME_BG = '#001529';
// the panel's corner (16 = 4 x the 4px grid; larger than the 8px surfaces inside it, on purpose)
const PANEL_RADIUS = 16;
// the dark theme's fills (white at low opacity) for the menu on the brand frame: hover and selected
const DARK = theme.getDesignToken({ algorithm: theme.darkAlgorithm });

const AppShell: React.FC<AppShellProps> = ({ selected: selectedKey = 'home', children }) => {
  const { token } = theme.useToken();
  const [selected, setSelected] = useState(selectedKey);
  // the side menu starts collapsed below lg (992), so the first layout does not jump
  const [collapsed, setCollapsed] = useState(() => typeof window !== 'undefined' && window.matchMedia(`(max-width: ${token.screenLG - 0.02}px)`).matches);
  // phones (< md 768): no side menu, it opens in a Drawer; the search field becomes a button
  const phone = useIsPhone();
  const [navOpen, setNavOpen] = useState(false);
  useEffect(() => {
    if (!phone) setNavOpen(false);
  }, [phone]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [history, setHistory] = useState<SearchModalItem[]>(SEARCH_HISTORY);
  // ⌘ K / Ctrl K opens the search anywhere on the page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((isMac ? e.metaKey : e.ctrlKey) && e.key?.toLowerCase() === 'k') {
        e.preventDefault();
        // capture phase + stopPropagation: the host page (e.g. Storybook's own search) does not also take it
        e.stopPropagation();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  const menuItems: MenuProps['items'] = NAV.map((item) => {
    const active = selected === item.key || !!item.children?.some((c) => c.key === selected);
    return { key: item.key, label: item.label, icon: active ? item.activeIcon : item.icon, children: item.children };
  });
  // the submenu of the current page starts open
  const parentOfSelected = NAV.find((item) => item.children?.some((c) => c.key === selected))?.key;
  const [openKeys, setOpenKeys] = useState<string[]>(parentOfSelected ? [parentOfSelected] : []);
  const bottomItems: MenuProps['items'] = [
    { key: 'collapse', label: collapsed ? 'Mở' : 'Thu gọn', icon: collapsed ? <ChevronRightDoubleLine /> : <ChevronLeftDoubleLine /> },
  ];

  const searchModal = (
    <SearchModal
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      // centred on the screen (user 2026-10-21)
      groups={SEARCH_GROUPS}
      history={history}
      onClearHistory={() => setHistory([])}
      onSelect={(item) => setHistory((h) => [item, ...h.filter((x) => x.key !== item.key)].slice(0, 9))}
    />
  );
  // collapsed below lg (992), expanded above, as the window changes
  const screens = Grid.useBreakpoint();
  useEffect(() => {
    if (screens.lg !== undefined) setCollapsed(!screens.lg);
  }, [screens.lg]);
  // the page's own mode (FabiProvider's algorithm), for surfaces opened from the dark frame
  const pageAlgorithm = useContext(ConfigProvider.ConfigContext).theme?.algorithm ?? theme.defaultAlgorithm;
  const openSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSearchOpen(true);
    }
  };

  if (!phone) {
    // the panel sits 4px inside the frame on top, right and bottom (user 2026-10-21: 4, not 8)
    const gap = token.marginXXS;
    return (
      <ConfigProvider locale={viVN}>
        <Flex style={{ height: '100vh', overflow: 'hidden', background: FRAME_BG }}>
          {/* fixed dark area: the whole frame takes the dark theme (FABi's darkAlgorithm keeps the brand) */}
          <ConfigProvider
            theme={{
              algorithm: theme.darkAlgorithm,
              components: {
                Menu: {
                  darkItemBg: 'transparent',
                  darkSubMenuItemBg: 'transparent',
                  darkItemColor: DARK.colorText,
                  darkItemHoverColor: DARK.colorTextLightSolid,
                  darkItemHoverBg: DARK.colorFillTertiary,
                  darkItemSelectedBg: DARK.colorFillSecondary,
                  darkItemSelectedColor: DARK.colorTextLightSolid,
                  // items (and their selected background) as wide as the search field above: same 12px inset (the
                  // scrollbar floats over the list and takes no room, OverlayScroll)
                  itemMarginInline: token.paddingSM,
                  // group titles ("Mở rộng"): small secondary text that only labels the group
                  darkGroupTitleColor: DARK.colorTextSecondary,
                  groupTitleFontSize: token.fontSizeSM,
                },
              },
            }}
          >
            <Flex
              component="nav"
              aria-label="Điều hướng chính"
              vertical
              style={{ width: collapsed ? 80 : 240, flex: 'none', height: '100%', transition: `width ${token.motionDurationMid}` }}
            >
              <Flex vertical gap={token.marginSM} style={{ padding: `${token.padding}px ${token.paddingSM}px ${token.paddingXS}px` }}>
                <Flex align="center" justify={collapsed ? 'center' : 'flex-start'} style={{ height: token.controlHeight, color: token.colorTextLightSolid, paddingInline: collapsed ? 0 : token.paddingXXS }}>
                  {/* collapsed: the FABi mark instead of the wordmark (user 2026-10-21) */}
                  {collapsed ? <LogoMark /> : <LogoWordmark />}
                </Flex>
                {collapsed ? (
                  // centred like the menu icons below it
                  <Flex justify="center">
                    <Button type="text" icon={<SearchSmLine />} aria-label="Tìm kiếm" aria-haspopup="dialog" onClick={() => setSearchOpen(true)} />
                  </Flex>
                ) : (
                  <div onClick={() => setSearchOpen(true)}>
                    <Input
                      readOnly
                      variant="filled"
                      aria-label="Tìm kiếm"
                      aria-haspopup="dialog"
                      placeholder="Tìm kiếm"
                      prefix={<SearchSmLine />}
                      suffix={<Typography.Text type="secondary" keyboard>{shortcut}</Typography.Text>}
                      onKeyDown={openSearchKey}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                )}
              </Flex>
              <OverlayScroll style={{ flex: 1 }} dark={{ thumb: DARK.colorBorder, thumbHover: DARK.colorTextQuaternary }}>
                <Menu
                  theme="dark"
                  mode="inline"
                  selectedKeys={[selected]}
                  {...(collapsed ? {} : { openKeys, onOpenChange: setOpenKeys })}
                  inlineCollapsed={collapsed}
                  onClick={(e) => setSelected(e.key)}
                  items={[...(menuItems ?? []), ...EXTENSION_ITEMS]}
                  className="fabi-app-menu"
                  style={{ borderInlineEnd: 0, paddingBlock: token.paddingXS }}
                />
              </OverlayScroll>
              <Menu
                theme="dark"
                mode="inline"
                selectable={false}
                inlineCollapsed={collapsed}
                items={bottomItems}
                onClick={() => setCollapsed(!collapsed)}
                style={{ borderInlineEnd: 0, paddingBlock: token.paddingXXS }}
              />
              {/* account and notifications at the bottom of the frame, as in the reference; AI and language in the account menu */}
              <Flex vertical={collapsed} align="center" gap="small" style={{ padding: `${token.paddingXS}px ${token.paddingSM}px ${token.padding}px` }}>
                <Dropdown
                  menu={{ items: [...COMPACT_ITEMS, ...accountItems] }}
                  placement="topLeft"
                  trigger={['click']}
                  // the menu is a surface of the page, not part of the dark frame: it takes the page's mode (light in
                  // Light, dark in Dark; user 2026-10-21)
                  popupRender={(menu) => <ConfigProvider theme={{ algorithm: pageAlgorithm }}>{menu}</ConfigProvider>}
                >
                  <Button type="text" aria-label="Tài khoản: Chanh dev" style={{ flex: collapsed ? 'none' : 1, minWidth: 0, justifyContent: 'flex-start' }}>
                    <Flex align="center" gap="small" style={{ minWidth: 0 }}>
                      <Avatar size="small" icon={<User01Line />} />
                      {!collapsed && <Typography.Text ellipsis>Chanh dev</Typography.Text>}
                    </Flex>
                  </Button>
                </Dropdown>
                <Badge count={3} size="small">
                  <Button type="text" shape="circle" icon={<Bell02Line />} aria-label="Thông báo, 3 mới" />
                </Badge>
              </Flex>
            </Flex>
          </ConfigProvider>
          {searchModal}
          <style>{`
            /* "Mở rộng" group title: starts where the item icons do (item margin + the inline indent 24), with 16px more
               room above it than between items, so the two lists read as separate (user 2026-10-21) */
            .fabi-app-menu .fabi-menu-item-group-title { margin-top: ${token.margin}px; padding-inline-start: ${token.paddingSM + token.paddingLG}px; }
            /* collapsed (icons only): no room for the text, the title becomes a thin divider line */
            .fabi-app-menu.fabi-menu-inline-collapsed .fabi-menu-item-group-title { height: 1px; margin: ${token.marginXS}px ${token.paddingSM}px; padding: 0; overflow: hidden; font-size: 0; background: ${DARK.colorSplit}; }
          `}</style>
          {/* the page: a rounded panel inset in the frame; it scrolls, the frame does not. The panel clips its corners;
              the scrollbar floats over the page 4px inside the edge and takes no room (OverlayScroll), so the page's
              padding never changes when it shows (user 2026-10-21, as the reference). No sideways scroll: wide tables
              scroll in their own box. */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              margin: `${gap}px ${gap}px ${gap}px 0`,
              borderRadius: PANEL_RADIUS,
              overflow: 'hidden',
              background: token.colorBgLayout,
            }}
          >
            <OverlayScroll style={{ height: '100%' }} fadeBottom={token.colorBgLayout} scrollProps={{ [APP_SCROLL_ATTR]: '' }}>
              <Layout style={{ minHeight: '100%', background: token.colorBgLayout }}>{children}</Layout>
            </OverlayScroll>
          </div>
        </Flex>
      </ConfigProvider>
    );
  }

  // phones: the dark header and the menu in a Drawer; the page scrolls in the window
  return (
    // the app's UI is Vietnamese (pickers, empty states, pagination…): set it once at the app root
    <ConfigProvider locale={viVN}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: token.marginXS,
            paddingInline: token.padding,
            background: FRAME_BG,
          }}
        >
          <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
            <Button type="text" shape="circle" icon={<Menu01Line />} aria-label="Mở menu" aria-expanded={navOpen} onClick={() => setNavOpen(true)} />
          </ConfigProvider>
          <Flex align="center" style={{ flex: '1 0 auto', color: token.colorTextLightSolid }}>
            <LogoWordmark />
          </Flex>
          <HeaderActions onSearch={() => setSearchOpen(true)} menuAlgorithm={pageAlgorithm} />
        </Header>
        {searchModal}
        <Drawer
          title="Menu"
          placement="left"
          open={navOpen}
          onClose={() => setNavOpen(false)}
          size={256}
          styles={{ body: { padding: 0 } }}
        >
          <Menu
            mode="inline"
            selectedKeys={[selected]}
            defaultOpenKeys={parentOfSelected ? [parentOfSelected] : []}
            onClick={(e) => {
              setSelected(e.key);
              setNavOpen(false);
            }}
            items={[...(menuItems ?? []), ...EXTENSION_ITEMS]}
            style={{ borderInlineEnd: 0, paddingBlock: token.paddingXS }}
          />
        </Drawer>
        <Layout>{children}</Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default AppShell;
