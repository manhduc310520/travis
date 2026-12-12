// Docs page and examples: menu. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/horizontal"
import Demo0Source from "./demo/horizontal.tsx?raw"
import Demo1 from "./demo/inline"
import Demo1Source from "./demo/inline.tsx?raw"
import Demo2 from "./demo/inline-collapsed"
import Demo2Source from "./demo/inline-collapsed.tsx?raw"
import Demo3 from "./demo/tooltip"
import Demo3Source from "./demo/tooltip.tsx?raw"
import Demo4 from "./demo/sider-current"
import Demo4Source from "./demo/sider-current.tsx?raw"
import Demo5 from "./demo/vertical"
import Demo5Source from "./demo/vertical.tsx?raw"
import Demo6 from "./demo/theme"
import Demo6Source from "./demo/theme.tsx?raw"
import Demo7 from "./demo/submenu-theme"
import Demo7Source from "./demo/submenu-theme.tsx?raw"
import Demo8 from "./demo/switch-mode"
import Demo8Source from "./demo/switch-mode.tsx?raw"
import Demo9 from "./demo/style-class"
import Demo9Source from "./demo/style-class.tsx?raw"
import Demo10 from "./demo/custom-popup-render"
import Demo10Source from "./demo/custom-popup-render.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Menu đa năng dùng cho điều hướng." : "A versatile menu for navigation."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nĐiều hướng là phần quan trọng của mọi website, vì một hệ thống điều hướng tốt giúp người dùng di chuyển trong website nhanh chóng và hiệu quả. FABi CMS Design System cung cấp hai kiểu điều hướng: trên cùng và bên cạnh. Điều hướng trên cùng thể hiện toàn bộ danh mục và chức năng của website. Điều hướng bên cạnh thể hiện cấu trúc nhiều cấp của website.\n\nThêm các layout có điều hướng: Layout.\n\n## Lưu ý cho lập trình viên\n\n- Menu được render thành phần tử `ul`, nên chỉ hỗ trợ [phần tử `li` và `script-supporting`](https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element) làm node con. Node tuỳ chỉnh của bạn cần được bọc bằng `Menu.Item`.\n- Menu cần thu thập cấu trúc node của mình, nên children của nó phải là `Menu.*` hoặc các HOC bao bọc.\n\n## Ví dụ" : "## When To Use\n\nNavigation is an important part of any website, as a good navigation setup allows users to move around the site quickly and efficiently. FABi CMS Design System offers two navigation options: top and side. Top navigation provides all the categories and functions of the website. Side navigation provides the multi-level structure of the website.\n\nMore layouts with navigation: Layout.\n\n## Notes for developers\n\n- Menu is rendered as a `ul` element, so it only supports [`li` and `script-supporting` elements](https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element) as children nodes. Your customized node should be wrapped by `Menu.Item`.\n- Menu needs to collect its node structure, so its children should be `Menu.*` or encapsulated HOCs.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="menu-demo-horizontal" title="Top Navigation" of={TopNavigation} code={Demo0Source}>
        <DocMarkdown>{vi ? "Menu điều hướng ngang ở phía trên." : "Horizontal top navigation menu."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-inline" title="Inline menu" of={InlineMenu} code={Demo1Source}>
        <DocMarkdown>{vi ? "Menu dọc với các submenu inline." : "Vertical menu with inline submenus."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-inline-collapsed" title="Collapsed inline menu" of={CollapsedInlineMenu} code={Demo2Source}>
        <DocMarkdown>{vi ? "Menu inline có thể thu gọn.\n\nĐây là demo đầy đủ với layout có sider." : "Inline menu could be collapsed."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-tooltip" title="Menu tooltip" of={MenuTooltip} code={Demo3Source}>
        <DocMarkdown>{vi ? "Cấu hình `tooltip` ở chế độ inline thu gọn, hoặc tắt nó." : "Configure `tooltip` in inline collapsed mode, or disable it."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-sider-current" title="Open current submenu only" of={OpenCurrentSubmenuOnly} code={Demo4Source}>
        <DocMarkdown>{vi ? "Nhấp vào menu và bạn sẽ thấy tất cả các menu khác được thu gọn để giữ toàn bộ menu gọn gàng." : "Click the menu and you will see that all the other menus gets collapsed to keep the entire menu compact."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-vertical" title="Vertical menu" of={VerticalMenu} code={Demo5Source}>
        <DocMarkdown>{vi ? "Submenu mở dưới dạng pop-up." : "Submenus open as pop-ups."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-theme" title="Menu Themes" of={MenuThemes} code={Demo6Source}>
        <DocMarkdown>{vi ? "Có hai theme tích hợp sẵn: `light` và `dark`. Giá trị mặc định là `light`." : "There are two built-in themes: `light` and `dark`. The default value is `light`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-submenu-theme" title="Sub-menu theme" of={SubMenuTheme} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể cấu hình theme của SubMenu bằng prop `theme` để có hiệu ứng màu theme khác nhau. Ví dụ này dùng dark cho root và light cho SubMenu." : "You can config SubMenu theme with `theme` prop to enable different theme color effect. This sample is dark for root and light for SubMenu."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-switch-mode" title="Switch the menu type" of={SwitchTheMenuType} code={Demo8Source}>
        <DocMarkdown>{vi ? "Hiển thị chế độ chuyển đổi động (giữa `inline` và `vertical`)." : "Show the dynamic switching mode (between `inline` and `vertical`)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Menu bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Menu by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="menu-demo-custom-popup-render" title="Custom Submenu Render" of={CustomSubmenuRender} code={Demo10Source}>
        <DocMarkdown>{vi ? "Dùng prop `popupRender` để tuỳ chỉnh việc render popup của submenu." : "Use the `popupRender` prop to customize submenu popup rendering."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Menu\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpenKeys | Mảng các key của submenu được mở mặc định | string\\[] | - | × |\n| defaultSelectedKeys | Mảng các key của menu item được chọn mặc định | string\\[] | - | × |\n| expandIcon | Icon mở rộng tuỳ chỉnh của submenu | ReactNode \\| `(props: SubMenuProps & { isSubMenu: boolean }) => ReactNode` | - | ✓ |\n| forceSubMenuRender | Render submenu vào DOM trước khi nó hiển thị | boolean | false | × |\n| inlineCollapsed | Chỉ định trạng thái thu gọn khi menu ở chế độ inline | boolean | - | × |\n| inlineIndent | Độ thụt lề (tính bằng pixel) của các menu item inline ở mỗi cấp | number | 24 | × |\n| items | Nội dung menu item | [ItemType\\[\\]](#itemtype) | - | × |\n| mode | Kiểu của menu | `vertical` \\| `horizontal` \\| `inline` | `vertical` | × |\n| multiple | Cho phép chọn nhiều mục | boolean | false | × |\n| openKeys | Mảng các key của submenu đang mở | string\\[] | - | × |\n| overflowedIndicator | Icon dấu ba chấm tuỳ chỉnh khi menu thu gọn theo chiều ngang | ReactNode | `<EllipsisOutlined />` | × |\n| selectable | Cho phép chọn menu item | boolean | true | × |\n| selectedKeys | Mảng các key của menu item đang được chọn | string\\[] | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| subMenuCloseDelay | Thời gian trễ để ẩn submenu khi chuột rời đi (tính bằng giây) | number | 0.1 | × |\n| subMenuOpenDelay | Thời gian trễ để hiện submenu khi chuột đi vào (tính bằng giây) | number | 0 | × |\n| tooltip | Cấu hình prop tooltip cho menu item ở chế độ inline thu gọn. Đặt là `false` để tắt. | false \\| TooltipProps | - | × |\n| theme | Theme màu của menu | `light` \\| `dark` | `light` | × |\n| triggerSubMenuAction | Hành động nào có thể mở/đóng submenu | `hover` \\| `click` | `hover` | × |\n| onClick | Được gọi khi nhấp vào một menu item | function({ key, keyPath, domEvent, itemData }) | - | × |\n| onDeselect | Được gọi khi bỏ chọn một menu item (chỉ ở chế độ multiple) | function({ key, keyPath, selectedKeys, domEvent, itemData }) | - | × |\n| onOpenChange | Được gọi khi submenu được mở hoặc đóng | function(openKeys: string\\[]) | - | × |\n| onSelect | Được gọi khi chọn một menu item | function({ key, keyPath, selectedKeys, domEvent, itemData }) | - | × |\n| popupRender | Hàm render popup tuỳ chỉnh cho submenu | (node: ReactElement, props: { item: SubMenuProps; keys: string[] }) => ReactNode | - | × |\n\n> Xem thêm tuỳ chọn tại @rc-component/menu\n\n### ItemType\n\n> type ItemType = [MenuItemType](#menuitemtype) | [SubMenuType](#submenutype) | [MenuItemGroupType](#menuitemgrouptype) | [MenuDividerType](#menudividertype);\n\n#### MenuItemType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| danger | Hiển thị style danger | boolean | false |\n| disabled | Menu item có bị vô hiệu hoá hay không | boolean | false |\n| extra | Phần phụ của menu item | ReactNode | - |\n| icon | Icon của menu item | ReactNode | - |\n| key | ID duy nhất của menu item | string | - |\n| label | Nhãn menu | ReactNode | - |\n| title | Đặt tiêu đề hiển thị cho mục đã thu gọn | string | - |\n\n#### SubMenuType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| children | Submenu hoặc menu item con | [ItemType\\[\\]](#itemtype) | - |\n| disabled | Submenu có bị vô hiệu hoá hay không | boolean | false |\n| icon | Icon của submenu | ReactNode | - |\n| key | ID duy nhất của submenu | string | - |\n| label | Nhãn menu | ReactNode | - |\n| popupClassName | Tên class của submenu, không có tác dụng khi `mode=\"inline\"` | string | - |\n| popupOffset | Độ lệch của submenu, không có tác dụng khi `mode=\"inline\"` | \\[number, number] | - |\n| theme | Theme màu của SubMenu (mặc định kế thừa từ Menu) | `light` \\| `dark` | - |\n| onTitleClick | Hàm callback được thực thi khi nhấp vào tiêu đề submenu | function({ key, domEvent }) | - |\n| popupRender | Hàm render popup tuỳ chỉnh cho submenu hiện tại | (node: ReactElement, props: { item: SubMenuProps; keys: string[] }) => ReactNode | - |\n\n#### MenuItemGroupType\n\nĐặt `type` là `group` để tạo thành nhóm:\n\n" : "## API\n\n### Menu\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpenKeys | Array with the keys of default opened sub menus | string\\[] | - | × |\n| defaultSelectedKeys | Array with the keys of default selected menu items | string\\[] | - | × |\n| expandIcon | custom expand icon of submenu | ReactNode \\| `(props: SubMenuProps & { isSubMenu: boolean }) => ReactNode` | - | ✓ |\n| forceSubMenuRender | Render submenu into DOM before it becomes visible | boolean | false | × |\n| inlineCollapsed | Specifies the collapsed status when menu is inline mode | boolean | - | × |\n| inlineIndent | Indent (in pixels) of inline menu items on each level | number | 24 | × |\n| items | Menu item content | [ItemType\\[\\]](#itemtype) | - | × |\n| mode | Type of menu | `vertical` \\| `horizontal` \\| `inline` | `vertical` | × |\n| multiple | Allows selection of multiple items | boolean | false | × |\n| openKeys | Array with the keys of currently opened sub-menus | string\\[] | - | × |\n| overflowedIndicator | Customized the ellipsis icon when menu is collapsed horizontally | ReactNode | `<EllipsisOutlined />` | × |\n| selectable | Allows selecting menu items | boolean | true | × |\n| selectedKeys | Array with the keys of currently selected menu items | string\\[] | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| subMenuCloseDelay | Delay time to hide submenu when mouse leaves (in seconds) | number | 0.1 | × |\n| subMenuOpenDelay | Delay time to show submenu when mouse enters, (in seconds) | number | 0 | × |\n| tooltip | Config tooltip props for menu items in inline collapsed mode. Set to `false` to disable. | false \\| TooltipProps | - | × |\n| theme | Color theme of the menu | `light` \\| `dark` | `light` | × |\n| triggerSubMenuAction | Which action can trigger submenu open/close | `hover` \\| `click` | `hover` | × |\n| onClick | Called when a menu item is clicked | function({ key, keyPath, domEvent, itemData }) | - | × |\n| onDeselect | Called when a menu item is deselected (multiple mode only) | function({ key, keyPath, selectedKeys, domEvent, itemData }) | - | × |\n| onOpenChange | Called when sub-menus are opened or closed | function(openKeys: string\\[]) | - | × |\n| onSelect | Called when a menu item is selected | function({ key, keyPath, selectedKeys, domEvent, itemData }) | - | × |\n| popupRender | Custom popup renderer for submenu | (node: ReactElement, props: { item: SubMenuProps; keys: string[] }) => ReactNode | - | × |\n\n> More options in @rc-component/menu\n\n### ItemType\n\n> type ItemType = [MenuItemType](#menuitemtype) | [SubMenuType](#submenutype) | [MenuItemGroupType](#menuitemgrouptype) | [MenuDividerType](#menudividertype);\n\n#### MenuItemType\n\n| Property | Description | Type | Default |\n| -------- | ------------------------------------ | --------- | ------- |\n| danger | Display the danger style | boolean | false |\n| disabled | Whether menu item is disabled | boolean | false |\n| extra | The extra of the menu item | ReactNode | - |\n| icon | The icon of the menu item | ReactNode | - |\n| key | Unique ID of the menu item | string | - |\n| label | Menu label | ReactNode | - |\n| title | Set display title for collapsed item | string | - |\n\n#### SubMenuType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| children | Sub-menus or sub-menu items | [ItemType\\[\\]](#itemtype) | - |\n| disabled | Whether sub-menu is disabled | boolean | false |\n| icon | Icon of sub menu | ReactNode | - |\n| key | Unique ID of the sub-menu | string | - |\n| label | Menu label | ReactNode | - |\n| popupClassName | Sub-menu class name, not working when `mode=\"inline\"` | string | - |\n| popupOffset | Sub-menu offset, not working when `mode=\"inline\"` | \\[number, number] | - |\n| theme | Color theme of the SubMenu (inherits from Menu by default) | `light` \\| `dark` | - |\n| onTitleClick | Callback executed when the sub-menu title is clicked | function({ key, domEvent }) | - |\n| popupRender | Custom popup renderer for current sub-menu | (node: ReactElement, props: { item: SubMenuProps; keys: string[] }) => ReactNode | - |\n\n#### MenuItemGroupType\n\nDefine `type` as `group` to make as group:\n\n", "```ts\nconst groupItem = {\n  type: 'group', // Must have\n  label: 'My Group',\n  children: [],\n};\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| children | Menu item con | [MenuItemType\\[\\]](#menuitemtype) | - |\n| label | Tiêu đề của nhóm | ReactNode | - |\n\n#### MenuDividerType\n\nĐường phân cách giữa các menu item, chỉ dùng trong Menu popup dọc hoặc Dropdown Menu. Cần đặt `type` là `divider`:\n\n" : "\n\n| Property | Description | Type | Default |\n| -------- | ---------------------- | --------------------------------- | ------- |\n| children | Sub-menu items | [MenuItemType\\[\\]](#menuitemtype) | - |\n| label | The title of the group | ReactNode | - |\n\n#### MenuDividerType\n\nDivider line in between menu items, only used in vertical popup Menu or Dropdown Menu. Need define the `type` as `divider`:\n\n", "```ts\nconst dividerItem = {\n  type: 'divider', // Must have\n};\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| dashed | Đường kẻ có phải nét đứt hay không | boolean | false |\n\n## Câu hỏi thường gặp\n\n### Tại sao children của Menu bị render hai lần?\n\nMenu thu thập thông tin cấu trúc bằng render hai lần để hỗ trợ việc dùng HOC. Gộp thành một lần render có thể khiến logic phức tạp hơn nhiều. Chúng tôi hoan nghênh các đóng góp giúp cải thiện logic thu thập này.\n\n### Tại sao Menu không thu gọn responsive trong Flex layout?\n\nMenu sẽ render đầy đủ các item trong flex layout rồi mới thu gọn. Bạn cần báo cho flex không tính độ rộng của Menu để bật responsive:\n\n" : "\n\n| Property | Description | Type | Default |\n| -------- | ---------------------- | ------- | ------- |\n| dashed | Whether line is dashed | boolean | false |\n\n## FAQ\n\n### Why will Menu's children be rendered twice?\n\nMenu collects structure info with twice-render to support HOC usage. Merging into one render may cause the logic to become much more complex. Contributions to help improve the collection logic are welcomed.\n\n### Why Menu do not responsive collapse in Flex layout?\n\nMenu will render fully item in flex layout and then collapse it. You need tell flex not consider Menu width to enable responsive:\n\n", "```jsx\n<div style={{ flex }}>\n  <div style={{ ... }}>Some Content</div>\n  <Menu style={{ minWidth: 0, flex: \"auto\" }} />\n</div>\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Menu" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Navigation/Menu",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Menu đa năng dùng cho điều hướng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Top Navigation */
export const TopNavigation: Story = {
  name: "Top Navigation",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Menu điều hướng ngang ở phía trên." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Inline menu */
export const InlineMenu: Story = {
  name: "Inline menu",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Menu dọc với các submenu inline." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Collapsed inline menu */
export const CollapsedInlineMenu: Story = {
  name: "Collapsed inline menu",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Menu inline có thể thu gọn.\n\nĐây là demo đầy đủ với layout có sider." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Menu tooltip */
export const MenuTooltip: Story = {
  name: "Menu tooltip",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình `tooltip` ở chế độ inline thu gọn, hoặc tắt nó." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Open current submenu only */
export const OpenCurrentSubmenuOnly: Story = {
  name: "Open current submenu only",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Nhấp vào menu và bạn sẽ thấy tất cả các menu khác được thu gọn để giữ toàn bộ menu gọn gàng." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Vertical menu */
export const VerticalMenu: Story = {
  name: "Vertical menu",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Submenu mở dưới dạng pop-up." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Menu Themes */
export const MenuThemes: Story = {
  name: "Menu Themes",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Có hai theme tích hợp sẵn: `light` và `dark`. Giá trị mặc định là `light`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Sub-menu theme */
export const SubMenuTheme: Story = {
  name: "Sub-menu theme",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể cấu hình theme của SubMenu bằng prop `theme` để có hiệu ứng màu theme khác nhau. Ví dụ này dùng dark cho root và light cho SubMenu." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Switch the menu type */
export const SwitchTheMenuType: Story = {
  name: "Switch the menu type",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị chế độ chuyển đổi động (giữa `inline` và `vertical`)." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Menu bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom Submenu Render */
export const CustomSubmenuRender: Story = {
  name: "Custom Submenu Render",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Dùng prop `popupRender` để tuỳ chỉnh việc render popup của submenu." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
