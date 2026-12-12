// Docs page and examples: breadcrumb. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Breadcrumb } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/withIcon"
import Demo1Source from "./demo/withIcon.tsx?raw"
import Demo2 from "./demo/withParams"
import Demo2Source from "./demo/withParams.tsx?raw"
import Demo3 from "./demo/separator"
import Demo3Source from "./demo/separator.tsx?raw"
import Demo4 from "./demo/overlay"
import Demo4Source from "./demo/overlay.tsx?raw"
import Demo5 from "./demo/separator-component"
import Demo5Source from "./demo/separator-component.tsx?raw"
import Demo6 from "./demo/debug-routes"
import Demo6Source from "./demo/debug-routes.tsx?raw"
import Demo7 from "./demo/style-class"
import Demo7Source from "./demo/style-class.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"dropdownIcon":{"description":"Icon dropdown tuỳ chỉnh"},"items":{"description":"Thông tin ngăn xếp route của router"},"itemRender":{"description":"Hàm render item tuỳ chỉnh, dùng cùng react-router, xem [ví dụ](#dung-vi-browserhistory)"},"params":{"description":"Tham số route"},"separator":{"description":"Dấu phân cách tuỳ chỉnh"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị vị trí hiện tại trong một cấu trúc phân cấp, và cho phép quay lại các cấp cao hơn." : "Display the current location within a hierarchy. And allow going back to states higher up in the hierarchy."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi hệ thống có hơn hai tầng phân cấp.\n- Khi cần cho người dùng biết họ đang ở đâu.\n- Khi người dùng có thể cần điều hướng ngược lên cấp cao hơn.\n\n## Ví dụ" : "## When To Use\n\n- When the system has more than two layers in a hierarchy.\n- When you need to inform the user of where they are.\n- When the user may need to navigate back to a higher level.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="breadcrumb-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "The simplest use."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-withicon" title="With an Icon" of={WithAnIcon} code={Demo1Source}>
        <DocMarkdown>{vi ? "Icon nên đặt phía trước văn bản. Một `<svg>` thuần từ thư viện icon bên thứ ba (ví dụ lucide, react-icons) sẽ tự căn giữa theo chiều dọc với văn bản và có khoảng cách với văn bản." : "The icon should be placed in front of the text. A bare `<svg>` from a third-party icon library (e.g. lucide, react-icons) stays vertically centred with, and spaced from, the text."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-withparams" title="With Params" of={WithParams} code={Demo2Source}>
        <DocMarkdown>{vi ? "Với tham số route." : "With route params."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-separator" title="Configuring the Separator" of={ConfiguringTheSeparator} code={Demo3Source}>
        <DocMarkdown>{vi ? "Có thể tuỳ chỉnh dấu phân cách bằng thuộc tính separator: `separator=\">\"`." : "The separator can be customized by setting the separator property: `separator=\">\"`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-overlay" title="Bread crumbs with drop down menu" of={BreadCrumbsWithDropDownMenu} code={Demo4Source}>
        <DocMarkdown>{vi ? "Breadcrumb hỗ trợ menu thả xuống." : "Breadcrumbs support drop down menu."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-separator-component" title="Configuring the Separator Independently" of={ConfiguringTheSeparatorIndependently} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh dấu phân cách riêng cho từng vị trí." : "Customize separator for each other."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-debug-routes" title="Debug Routes" of={DebugRoutes} code={Demo6Source}>
        <DocMarkdown>{vi ? "Gỡ lỗi `routes` gốc." : "Origin `routes` debug."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="breadcrumb-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Breadcrumb bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Breadcrumb by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Breadcrumb\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dropdownIcon | Icon dropdown tuỳ chỉnh | ReactNode | `<DownOutlined />` | ✓ |\n| items | Thông tin ngăn xếp route của router | [ItemType\\[\\]](#itemtype) | - | × |\n| itemRender | Hàm render item tuỳ chỉnh, dùng cùng react-router, xem [ví dụ](#dung-vi-browserhistory) | (route, params, routes, paths) => ReactNode | - | × |\n| params | Tham số route | object | - | × |\n| separator | Dấu phân cách tuỳ chỉnh | ReactNode | `/` | ✓ |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### ItemType\n\n> type ItemType = Omit&lt;[RouteItemType](#routeitemtype), 'title' | 'path'> | [SeparatorType](#separatortype)\n\n### RouteItemType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| className | Class css bổ sung | string | - |\n| dropdownProps | Props của dropdown | Dropdown | - |\n| href | Đích của hyperlink. Không dùng được cùng `path` | string | - |\n| path | Đường dẫn nối tiếp. Mỗi path sẽ nối với path trước đó. Không dùng được cùng `href` | string | - |\n| menu | Props của menu | MenuProps | - |\n| onClick | Thiết lập hàm xử lý sự kiện click | (e:MouseEvent) => void | - |\n| title | Tên của item | ReactNode | - |\n\n### SeparatorType\n\n" : "## API\n\n### Breadcrumb\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dropdownIcon | Custom dropdown icon | ReactNode | `<DownOutlined />` | ✓ |\n| items | The routing stack information of router | [ItemType\\[\\]](#itemtype) | - | × |\n| itemRender | Custom item renderer, work with react-router, see [example](#use-with-browserhistory) | (route, params, routes, paths) => ReactNode | - | × |\n| params | Routing parameters | object | - | × |\n| separator | Custom separator | ReactNode | `/` | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### ItemType\n\n> type ItemType = Omit&lt;[RouteItemType](#routeitemtype), 'title' | 'path'> | [SeparatorType](#separatortype)\n\n### RouteItemType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| className | The additional css class | string | - |\n| dropdownProps | The dropdown props | Dropdown | - |\n| href | Target of hyperlink. Can not work with `path` | string | - |\n| path | Connected path. Each path will connect with prev one. Can not work with `href` | string | - |\n| menu | The menu props | MenuProps | - |\n| onClick | Set the handler to handle click event | (e:MouseEvent) => void | - |\n| title | item name | ReactNode | - |\n\n### SeparatorType\n\n", "```ts\nconst item = {\n  type: 'separator', // Must have\n  separator: '/',\n};\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| type | Đánh dấu là dấu phân cách | `separator` |  |\n| separator | Dấu phân cách tuỳ chỉnh | ReactNode | `/` |\n\n### Dùng với browserHistory\n\nLink của item Breadcrumb mặc định trỏ tới `#`. Bạn có thể dùng `itemRender` để tạo một Link cho `browserHistory`.\n\n" : "\n\n| Property | Description | Type | Default |\n| --------- | ----------------- | ----------- | ------- |\n| type | Mark as separator | `separator` |  |\n| separator | Custom separator | ReactNode | `/` |\n\n### Use with browserHistory\n\nThe link of Breadcrumb item targets `#` by default, you can use `itemRender` to make a `browserHistory` Link.\n\n", "```jsx\nimport { Link } from 'react-router';\n\nconst items = [\n  {\n    path: '/index',\n    title: 'home',\n  },\n  {\n    path: '/first',\n    title: 'first',\n    children: [\n      {\n        path: '/general',\n        title: 'General',\n      },\n      {\n        path: '/layout',\n        title: 'Layout',\n      },\n      {\n        path: '/navigation',\n        title: 'Navigation',\n      },\n    ],\n  },\n  {\n    path: '/second',\n    title: 'second',\n  },\n];\n\nfunction itemRender(currentRoute, params, items, paths) {\n  const isLast = currentRoute?.path === items[items.length - 1]?.path;\n\n  return isLast ? (\n    <span>{currentRoute.title}</span>\n  ) : (\n    <Link to={`/${paths.join('/')}`}>{currentRoute.title}</Link>\n  );\n}\n\nreturn <Breadcrumb itemRender={itemRender} items={items} />;\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Breadcrumb" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Navigation/Breadcrumb",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị vị trí hiện tại trong một cấu trúc phân cấp, và cho phép quay lại các cấp cao hơn." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"items":[{"title":"Home"},{"title":"Menu"},{"title":"Dishes"}]},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"dropdownIcon":{"description":"Custom dropdown icon","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<DownOutlined />"}},"control":{"type":"text"}},"items":{"description":"The routing stack information of router","table":{"type":{"summary":"ItemType[]"}},"control":{"type":"object"}},"itemRender":{"description":"Custom item renderer, work with react-router, see [example](#use-with-browserhistory)","table":{"type":{"summary":"(route, params, routes, paths) => ReactNode"}},"control":false},"params":{"description":"Routing parameters","table":{"type":{"summary":"object"}},"control":{"type":"object"}},"separator":{"description":"Custom separator","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"/"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Breadcrumb {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Breadcrumb, 'Breadcrumb']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** With an Icon */
export const WithAnIcon: Story = {
  name: "With an Icon",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Icon nên đặt phía trước văn bản. Một `<svg>` thuần từ thư viện icon bên thứ ba (ví dụ lucide, react-icons) sẽ tự căn giữa theo chiều dọc với văn bản và có khoảng cách với văn bản." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** With Params */
export const WithParams: Story = {
  name: "With Params",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Với tham số route." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Configuring the Separator */
export const ConfiguringTheSeparator: Story = {
  name: "Configuring the Separator",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Có thể tuỳ chỉnh dấu phân cách bằng thuộc tính separator: `separator=\">\"`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Bread crumbs with drop down menu */
export const BreadCrumbsWithDropDownMenu: Story = {
  name: "Bread crumbs with drop down menu",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Breadcrumb hỗ trợ menu thả xuống." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Configuring the Separator Independently */
export const ConfiguringTheSeparatorIndependently: Story = {
  name: "Configuring the Separator Independently",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh dấu phân cách riêng cho từng vị trí." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Debug Routes */
export const DebugRoutes: Story = {
  name: "Debug Routes",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Gỡ lỗi `routes` gốc." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Breadcrumb bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
