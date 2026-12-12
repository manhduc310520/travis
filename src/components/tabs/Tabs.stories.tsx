// Docs page and examples: tabs. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { Tabs } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/disabled"
import Demo1Source from "./demo/disabled.tsx?raw"
import Demo2 from "./demo/centered"
import Demo2Source from "./demo/centered.tsx?raw"
import Demo3 from "./demo/icon"
import Demo3Source from "./demo/icon.tsx?raw"
import Demo4 from "./demo/custom-indicator"
import Demo4Source from "./demo/custom-indicator.tsx?raw"
import Demo5 from "./demo/slide"
import Demo5Source from "./demo/slide.tsx?raw"
import Demo6 from "./demo/extra"
import Demo6Source from "./demo/extra.tsx?raw"
import Demo7 from "./demo/size"
import Demo7Source from "./demo/size.tsx?raw"
import Demo8 from "./demo/placement"
import Demo8Source from "./demo/placement.tsx?raw"
import Demo9 from "./demo/popupRender-Search"
import Demo9Source from "./demo/popupRender-Search.tsx?raw"
import Demo10 from "./demo/card"
import Demo10Source from "./demo/card.tsx?raw"
import Demo11 from "./demo/editable-card"
import Demo11Source from "./demo/editable-card.tsx?raw"
import Demo12 from "./demo/custom-add-trigger"
import Demo12Source from "./demo/custom-add-trigger.tsx?raw"
import Demo13 from "./demo/custom-tab-bar"
import Demo13Source from "./demo/custom-tab-bar.tsx?raw"
import Demo14 from "./demo/custom-tab-bar-node"
import Demo14Source from "./demo/custom-tab-bar-node.tsx?raw"
import Demo15 from "./demo/style-class"
import Demo15Source from "./demo/style-class.tsx?raw"
import Demo16 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"activeKey":{"description":"Key của TabPane hiện tại"},"addIcon":{"description":"Tuỳ chỉnh icon thêm, chỉ có tác dụng với `type=\"editable-card\"`"},"animated":{"description":"Có chuyển tab kèm animation hay không."},"centered":{"description":"Canh giữa các tab"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"defaultActiveKey":{"description":"Key của TabPane được kích hoạt ban đầu, nếu chưa đặt `activeKey`"},"hideAdd":{"description":"Có ẩn icon dấu cộng hay không. Chỉ có tác dụng khi `type=\"editable-card\"`"},"indicator":{"description":"Tuỳ chỉnh `size` và `align` của indicator"},"items":{"description":"Cấu hình nội dung tab"},"more":{"description":"Tuỳ chỉnh menu thu gọn"},"removeIcon":{"description":"Icon xoá tuỳ chỉnh, chỉ có tác dụng với `type=\"editable-card\"`"},"renderTabBar":{"description":"Thay thế TabBar"},"size":{"description":"Kích thước thanh tab có sẵn"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"tabBarExtraContent":{"description":"Nội dung bổ sung trong thanh tab"},"tabBarGutter":{"description":"Khoảng cách giữa các tab"},"tabBarStyle":{"description":"Object style của thanh tab"},"tabPlacement":{"description":"Vị trí của các tab"},"destroyOnHidden":{"description":"Có huỷ TabPane không hoạt động khi đổi tab hay không"},"type":{"description":"Style cơ bản của tabs"},"onChange":{"description":"Hàm callback được thực thi khi tab đang hoạt động thay đổi"},"onEdit":{"description":"Hàm callback được thực thi khi tab được thêm hoặc xoá. Chỉ có tác dụng khi `type=\"editable-card\"`"},"onTabClick":{"description":"Hàm callback được thực thi khi nhấp vào tab"},"onTabScroll":{"description":"Kích hoạt khi tab cuộn"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Tabs giúp dễ dàng khám phá và chuyển đổi giữa các chế độ xem khác nhau." : "Tabs make it easy to explore and switch between different views."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "### Khi nào dùng\n\nFABi CMS Design System có 3 loại Tabs cho các tình huống khác nhau.\n\n- Card Tabs: để quản lý nhiều chế độ xem có thể đóng.\n- Normal Tabs: cho các khía cạnh chức năng của một trang.\n- Radio.Button: cho các tab thứ cấp.\n\n## Ví dụ" : "### When To Use\n\nFABi CMS Design System has 3 types of Tabs for different situations.\n\n- Card Tabs: for managing too many closeable views.\n- Normal Tabs: for functional aspects of a page.\n- Radio.Button: for secondary tabs.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tabs-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Mặc định kích hoạt tab đầu tiên." : "Default activate first tab."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-disabled" title="Disabled" of={Disabled} code={Demo1Source}>
        <DocMarkdown>{vi ? "Vô hiệu hoá một tab." : "Disabled a tab."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-centered" title="Centered" of={Centered} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tabs canh giữa." : "Centered tabs."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-icon" title="Icon" of={Icon} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tab có icon. `icon` cũng nhận một phần tử `<svg>` trần từ thư viện icon bên thứ ba, và nó vẫn được canh giữa theo chiều dọc so với nhãn." : "The Tab with Icon. `icon` also accepts a bare `<svg>` element from a third-party icon library, which stays vertically centred with the label."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-custom-indicator" title="Indicator" of={Indicator} code={Demo4Source}>
        <DocMarkdown>{vi ? "Đặt prop `indicator` để tuỳ chỉnh kích thước và căn chỉnh của indicator." : "Set `indicator` prop to custom indicator size and align."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-slide" title="Slide" of={Slide} code={Demo5Source}>
        <DocMarkdown>{vi ? "Để chứa được nhiều tab hơn, các tab có thể trượt sang trái và phải (hoặc lên và xuống)." : "In order to fit in more tabs, they can slide left and right (or up and down)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-extra" title="Extra content" of={ExtraContent} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể thêm các hành động bổ sung ở bên phải, bên trái hoặc cả hai bên của Tabs." : "You can add extra actions to the right or left or even both side of Tabs."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-size" title="Size" of={Size} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tabs kích thước lớn thường dùng ở header trang, còn kích thước nhỏ có thể dùng trong Modal." : "Large size tabs are usually used in page header, and small size could be used in Modal."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-placement" title="Placement" of={Placement} code={Demo8Source}>
        <DocMarkdown>{vi ? "Vị trí của tab: start, end, top hoặc bottom. Sẽ tự chuyển sang `top` trên mobile." : "Tab's placement: start, end, top or bottom. Will auto switch to `top` in mobile."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-popuprender-search" title="Custom Popup Search" of={CustomPopupSearch} code={Demo9Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh menu dropdown \"more\" của Tabs qua prop `popupRender`, hỗ trợ tìm kiếm và điều hướng bằng bàn phím." : "Customize the Tabs more dropdown menu via `popupRender` prop, supporting search and keyboard navigation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-card" title="Card type tab" of={CardTypeTab} code={Demo10Source}>
        <DocMarkdown>{vi ? "Một kiểu Tabs khác, không hỗ trợ chế độ dọc." : "Another type of Tabs, which doesn't support vertical mode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-editable-card" title="Add & close tab" of={AddCloseTab} code={Demo11Source}>
        <DocMarkdown>{vi ? "Chỉ Tabs kiểu card mới hỗ trợ thêm & đóng. +Dùng `closable={false}` để tắt việc đóng." : "Only card type Tabs support adding & closable. +Use `closable={false}` to disable close."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-custom-add-trigger" title="Customized trigger of new tab" of={CustomizedTriggerOfNewTab} code={Demo12Source}>
        <DocMarkdown>{vi ? "Ẩn icon dấu cộng mặc định, và gắn sự kiện cho nút kích hoạt tuỳ chỉnh." : "Hide default plus icon, and bind event for customized trigger."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tabs-demo-custom-tab-bar" title="Customized bar of tab" of={CustomizedBarOfTab} code={Demo13Source}>
        <DocMarkdown>{vi ? "Dùng [react-sticky-box](https://www.npmjs.com/package/react-sticky-box) và `renderTabBar`." : "Use [react-sticky-box](https://www.npmjs.com/package/react-sticky-box) and `renderTabBar`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>react-sticky-box</code></p>
      </DemoBox>
      <DemoBox id="tabs-demo-custom-tab-bar-node" title="Draggable Tabs" of={DraggableTabs} code={Demo14Source}>
        <DocMarkdown>{vi ? "Dùng [dnd-kit](https://github.com/clauderic/dnd-kit) để làm cho tab có thể kéo thả." : "Use [dnd-kit](https://github.com/clauderic/dnd-kit) to make tabs draggable."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="tabs-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo15Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tabs bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Tabs by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Tabs\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| activeKey | Key của TabPane hiện tại | string | - | × |\n| addIcon | Tuỳ chỉnh icon thêm, chỉ có tác dụng với `type=\"editable-card\"` | ReactNode | `<PlusOutlined />` | ✓ |\n| animated | Có chuyển tab kèm animation hay không. | boolean \\| { inkBar: boolean, tabPane: boolean } | { inkBar: true, tabPane: false } | × |\n| centered | Canh giữa các tab | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultActiveKey | Key của TabPane được kích hoạt ban đầu, nếu chưa đặt `activeKey` | string | `The key of first tab` | × |\n| hideAdd | Có ẩn icon dấu cộng hay không. Chỉ có tác dụng khi `type=\"editable-card\"` | boolean | false | × |\n| indicator | Tuỳ chỉnh `size` và `align` của indicator | { size?: number \\| (origin: number) => number; align: `start` \\| `center` \\| `end`; } | - | ✓ |\n| items | Cấu hình nội dung tab | [TabItemType](#tabitemtype) | [] | × |\n| more | Tuỳ chỉnh menu thu gọn | [MoreProps](#moreprops) | { icon: `<EllipsisOutlined />` , trigger: 'hover' } | ✓ |\n| removeIcon | Icon xoá tuỳ chỉnh, chỉ có tác dụng với `type=\"editable-card\"` | ReactNode | `<CloseOutlined />` | ✓ |\n| renderTabBar | Thay thế TabBar | (props: DefaultTabBarProps, DefaultTabBar: React.ComponentClass) => React.ReactElement | - | × |\n| size | Kích thước thanh tab có sẵn | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tabBarExtraContent | Nội dung bổ sung trong thanh tab | ReactNode \\| {left?: ReactNode, right?: ReactNode} | - | × |\n| tabBarGutter | Khoảng cách giữa các tab | number | - | × |\n| tabBarStyle | Object style của thanh tab | CSSProperties | - | × |\n| tabPlacement | Vị trí của các tab | `top` \\| `end` \\| `bottom` \\| `start` | `top` | × |\n| destroyOnHidden | Có huỷ TabPane không hoạt động khi đổi tab hay không | boolean | false | × |\n| type | Style cơ bản của tabs | `line` \\| `card` \\| `editable-card` | `line` | × |\n| onChange | Hàm callback được thực thi khi tab đang hoạt động thay đổi | (activeKey: string) => void | - | × |\n| onEdit | Hàm callback được thực thi khi tab được thêm hoặc xoá. Chỉ có tác dụng khi `type=\"editable-card\"` | (action === 'add' ? event : targetKey, action) => void | - | × |\n| onTabClick | Hàm callback được thực thi khi nhấp vào tab | (key: string, event: MouseEvent) => void | - | × |\n| onTabScroll | Kích hoạt khi tab cuộn | ({ direction: `left` \\| `right` \\| `top` \\| `bottom` }) => void | - | × |\n\nXem thêm tuỳ chọn tại @rc-component/tabs\n\n### TabItemType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| closeIcon | Tuỳ chỉnh icon đóng ở phần đầu của TabPane. Chỉ có tác dụng khi `type=\"editable-card\"`. Nút đóng sẽ bị ẩn khi đặt là `null` hoặc `false` | ReactNode | - |\n| destroyOnHidden | Có huỷ TabPane không hoạt động khi đổi tab hay không | boolean | false |\n| disabled | Vô hiệu hoá TabPane | boolean | false |\n| forceRender | Bắt buộc render nội dung trong tabs, không render lười sau khi nhấp vào tab | boolean | false |\n| key | Key của TabPane | string | - |\n| label | Phần tử văn bản ở đầu tab | ReactNode | - |\n| icon | Phần tử icon ở đầu tab | ReactNode | - |\n| children | Phần tử nội dung tab | ReactNode | - |\n| closable | Có hiển thị nút đóng (x) hay không, chỉ có tác dụng khi `type=\"editable-card\"` | boolean | true |\n\n### MoreProps\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| icon | Icon tuỳ chỉnh | ReactNode | - |\n| popupRender | Tuỳ chỉnh việc render menu dropdown | (menu: ReactElement, info: { restTabs: Tab[], onClose: () => void }) => ReactElement | - |\n| DropdownProps | Hỗ trợ các prop khác của Dropdown |  |  |\n\n## Semantic DOM" : "## API\n\n### Tabs\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| activeKey | Current TabPane's key | string | - | × |\n| addIcon | Customize add icon, only works with `type=\"editable-card\"` | ReactNode | `<PlusOutlined />` | ✓ |\n| animated | Whether to change tabs with animation. | boolean \\| { inkBar: boolean, tabPane: boolean } | { inkBar: true, tabPane: false } | × |\n| centered | Centers tabs | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultActiveKey | Initial active TabPane's key, if `activeKey` is not set | string | `The key of first tab` | × |\n| hideAdd | Hide plus icon or not. Only works while `type=\"editable-card\"` | boolean | false | × |\n| indicator | Customize `size` and `align` of indicator | { size?: number \\| (origin: number) => number; align: `start` \\| `center` \\| `end`; } | - | ✓ |\n| items | Configure tab content | [TabItemType](#tabitemtype) | [] | × |\n| more | Customize the collapse menu | [MoreProps](#moreprops) | { icon: `<EllipsisOutlined />` , trigger: 'hover' } | ✓ |\n| removeIcon | The custom icon of remove, only works with `type=\"editable-card\"` | ReactNode | `<CloseOutlined />` | ✓ |\n| renderTabBar | Replace the TabBar | (props: DefaultTabBarProps, DefaultTabBar: React.ComponentClass) => React.ReactElement | - | × |\n| size | Preset tab bar size | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tabBarExtraContent | Extra content in tab bar | ReactNode \\| {left?: ReactNode, right?: ReactNode} | - | × |\n| tabBarGutter | The gap between tabs | number | - | × |\n| tabBarStyle | Tab bar style object | CSSProperties | - | × |\n| tabPlacement | Placement of tabs | `top` \\| `end` \\| `bottom` \\| `start` | `top` | × |\n| destroyOnHidden | Whether destroy inactive TabPane when change tab | boolean | false | × |\n| type | Basic style of tabs | `line` \\| `card` \\| `editable-card` | `line` | × |\n| onChange | Callback executed when active tab is changed | (activeKey: string) => void | - | × |\n| onEdit | Callback executed when tab is added or removed. Only works while `type=\"editable-card\"` | (action === 'add' ? event : targetKey, action) => void | - | × |\n| onTabClick | Callback executed when tab is clicked | (key: string, event: MouseEvent) => void | - | × |\n| onTabScroll | Trigger when tab scroll | ({ direction: `left` \\| `right` \\| `top` \\| `bottom` }) => void | - | × |\n\nMore option at @rc-component/tabs\n\n### TabItemType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| closeIcon | Customize close icon in TabPane's head. Only works while `type=\"editable-card\"`. Close button will be hidden when setting to `null` or `false` | ReactNode | - |\n| destroyOnHidden | Whether destroy inactive TabPane when change tab | boolean | false |\n| disabled | Set TabPane disabled | boolean | false |\n| forceRender | Forced render of content in tabs, not lazy render after clicking on tabs | boolean | false |\n| key | TabPane's key | string | - |\n| label | Tab header text element | ReactNode | - |\n| icon | Tab header icon element | ReactNode | - |\n| children | Tab content element | ReactNode | - |\n| closable | Whether a close (x) button is visible, Only works while `type=\"editable-card\"` | boolean | true |\n\n### MoreProps\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| icon | The custom icon | ReactNode | - |\n| popupRender | Customize the dropdown menu render | (menu: ReactElement, info: { restTabs: Tab[], onClose: () => void }) => ReactElement | - |\n| DropdownProps | Support other Dropdown props |  |  |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo16 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Tabs" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Navigation/Tabs",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Tabs giúp dễ dàng khám phá và chuyển đổi giữa các chế độ xem khác nhau." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"items":[{"key":"1","label":"Tab 1","children":"Content of Tab 1"},{"key":"2","label":"Tab 2","children":"Content of Tab 2"}]},
  argTypes: {"activeKey":{"description":"Current TabPane's key","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"addIcon":{"description":"Customize add icon, only works with `type=\"editable-card\"`","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<PlusOutlined />"}},"control":{"type":"text"}},"animated":{"description":"Whether to change tabs with animation.","table":{"type":{"summary":"boolean | { inkBar: boolean, tabPane: boolean }"},"defaultValue":{"summary":"{ inkBar: true, tabPane: false }"}},"control":{"type":"object"}},"centered":{"description":"Centers tabs","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultActiveKey":{"description":"Initial active TabPane's key, if `activeKey` is not set","table":{"type":{"summary":"string"},"defaultValue":{"summary":"The key of first tab"}},"control":{"type":"text"}},"hideAdd":{"description":"Hide plus icon or not. Only works while `type=\"editable-card\"`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"indicator":{"description":"Customize `size` and `align` of indicator","table":{"type":{"summary":"{ size?: number | (origin: number) => number; align: start | center | end; }"}},"control":false},"items":{"description":"Configure tab content","table":{"type":{"summary":"TabItemType"},"defaultValue":{"summary":"[]"}},"control":false},"more":{"description":"Customize the collapse menu","table":{"type":{"summary":"MoreProps"},"defaultValue":{"summary":"{ icon: <EllipsisOutlined /> , trigger: 'hover' }"}},"control":false},"removeIcon":{"description":"The custom icon of remove, only works with `type=\"editable-card\"`","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<CloseOutlined />"}},"control":{"type":"text"}},"renderTabBar":{"description":"Replace the TabBar","table":{"type":{"summary":"(props: DefaultTabBarProps, DefaultTabBar: React.ComponentClass) => React.ReactElement"}},"control":false},"size":{"description":"Preset tab bar size","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"tabBarExtraContent":{"description":"Extra content in tab bar","table":{"type":{"summary":"ReactNode | {left?: ReactNode, right?: ReactNode}"}},"control":{"type":"object"}},"tabBarGutter":{"description":"The gap between tabs","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"tabBarStyle":{"description":"Tab bar style object","table":{"type":{"summary":"CSSProperties"}},"control":false},"tabPlacement":{"description":"Placement of tabs","table":{"type":{"summary":"top | end | bottom | start"},"defaultValue":{"summary":"top"}},"control":{"type":"select"},"options":["top","end","bottom","start"]},"destroyOnHidden":{"description":"Whether destroy inactive TabPane when change tab","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"type":{"description":"Basic style of tabs","table":{"type":{"summary":"line | card | editable-card"},"defaultValue":{"summary":"line"}},"control":{"type":"select"},"options":["line","card","editable-card"]},"onChange":{"description":"Callback executed when active tab is changed","table":{"type":{"summary":"(activeKey: string) => void"}},"action":"onChange"},"onEdit":{"description":"Callback executed when tab is added or removed. Only works while `type=\"editable-card\"`","table":{"type":{"summary":"(action === 'add' ? event : targetKey, action) => void"}},"action":"onEdit"},"onTabClick":{"description":"Callback executed when tab is clicked","table":{"type":{"summary":"(key: string, event: MouseEvent) => void"}},"action":"onTabClick"},"onTabScroll":{"description":"Trigger when tab scroll","table":{"type":{"summary":"({ direction: left | right | top | bottom }) => void"}},"action":"onTabScroll"}},
  render: (args) => <Tabs {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Tabs, 'Tabs']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Switch to the second tab', async () => {
      await userEvent.click(await canvas.findByText('Tab 2'))
      await waitFor(() => expect(canvasElement.querySelector('.fabi-tabs-tab-active')).toHaveTextContent('Tab 2'))
      await waitFor(() => expect(canvas.getByText('Content of Tab 2')).toBeVisible())
    })
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Mặc định kích hoạt tab đầu tiên." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Vô hiệu hoá một tab." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Centered */
export const Centered: Story = {
  name: "Centered",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tabs canh giữa." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Icon */
export const Icon: Story = {
  name: "Icon",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tab có icon. `icon` cũng nhận một phần tử `<svg>` trần từ thư viện icon bên thứ ba, và nó vẫn được canh giữa theo chiều dọc so với nhãn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Indicator */
export const Indicator: Story = {
  name: "Indicator",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Đặt prop `indicator` để tuỳ chỉnh kích thước và căn chỉnh của indicator." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Slide */
export const Slide: Story = {
  name: "Slide",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Để chứa được nhiều tab hơn, các tab có thể trượt sang trái và phải (hoặc lên và xuống)." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Extra content */
export const ExtraContent: Story = {
  name: "Extra content",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể thêm các hành động bổ sung ở bên phải, bên trái hoặc cả hai bên của Tabs." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tabs kích thước lớn thường dùng ở header trang, còn kích thước nhỏ có thể dùng trong Modal." },
      source: { code: Demo7Source, language: 'tsx' },
    },
    // a11y exception: the component renders the add-tab button inside the tablist
    a11y: { config: { rules: [{"id":"aria-required-children","enabled":false}] } },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Vị trí của tab: start, end, top hoặc bottom. Sẽ tự chuyển sang `top` trên mobile." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom Popup Search */
export const CustomPopupSearch: Story = {
  name: "Custom Popup Search",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh menu dropdown \"more\" của Tabs qua prop `popupRender`, hỗ trợ tìm kiếm và điều hướng bằng bàn phím." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Card type tab */
export const CardTypeTab: Story = {
  name: "Card type tab",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Một kiểu Tabs khác, không hỗ trợ chế độ dọc." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Add & close tab */
export const AddCloseTab: Story = {
  name: "Add & close tab",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Chỉ Tabs kiểu card mới hỗ trợ thêm & đóng. +Dùng `closable={false}` để tắt việc đóng." },
      source: { code: Demo11Source, language: 'tsx' },
    },
    // a11y exception: the component renders the add-tab button inside the tablist
    a11y: { config: { rules: [{"id":"aria-required-children","enabled":false}] } },
  },
}

/** Customized trigger of new tab */
export const CustomizedTriggerOfNewTab: Story = {
  name: "Customized trigger of new tab",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Ẩn icon dấu cộng mặc định, và gắn sự kiện cho nút kích hoạt tuỳ chỉnh." },
      source: { code: Demo12Source, language: 'tsx' },
    },
    // a11y exception: the component renders the add-tab button inside the tablist
    a11y: { config: { rules: [{"id":"aria-required-children","enabled":false}] } },
  },
}

/** Customized bar of tab */
export const CustomizedBarOfTab: Story = {
  name: "Customized bar of tab",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Dùng [react-sticky-box](https://www.npmjs.com/package/react-sticky-box) và `renderTabBar`." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Draggable Tabs */
export const DraggableTabs: Story = {
  name: "Draggable Tabs",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Dùng [dnd-kit](https://github.com/clauderic/dnd-kit) để làm cho tab có thể kéo thả." },
      source: { code: Demo14Source, language: 'tsx' },
    },
    // a11y exception: the component renders the add-tab button inside the tablist
    a11y: { config: { rules: [{"id":"aria-required-children","enabled":false}] } },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tabs bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}
