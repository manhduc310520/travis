// Docs page and examples: card. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Card } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/border-less"
import Demo1Source from "./demo/border-less.tsx?raw"
import Demo2 from "./demo/simple"
import Demo2Source from "./demo/simple.tsx?raw"
import Demo3 from "./demo/flexible-content"
import Demo3Source from "./demo/flexible-content.tsx?raw"
import Demo4 from "./demo/in-column"
import Demo4Source from "./demo/in-column.tsx?raw"
import Demo5 from "./demo/loading"
import Demo5Source from "./demo/loading.tsx?raw"
import Demo6 from "./demo/grid-card"
import Demo6Source from "./demo/grid-card.tsx?raw"
import Demo7 from "./demo/inner"
import Demo7Source from "./demo/inner.tsx?raw"
import Demo8 from "./demo/tabs"
import Demo8Source from "./demo/tabs.tsx?raw"
import Demo9 from "./demo/meta"
import Demo9Source from "./demo/meta.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"
import Demo12 from "./demo/_semantic_meta"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"actions":{"description":"Danh sách hành động, hiển thị ở cuối Card"},"activeTabKey":{"description":"Key của TabPane hiện tại"},"variant":{"description":"Các variant của Card"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"cover":{"description":"Ảnh bìa của card"},"defaultActiveTabKey":{"description":"Key của TabPane được kích hoạt ban đầu, nếu chưa đặt `activeTabKey`"},"extra":{"description":"Nội dung render ở góc trên bên phải của card"},"hoverable":{"description":"Nổi lên khi rê chuột vào card"},"loading":{"description":"Hiển thị chỉ báo đang tải trong khi nội dung của card đang được lấy về"},"size":{"description":"Kích thước của card"},"tabBarExtraContent":{"description":"Nội dung bổ sung trong thanh tab"},"tabList":{"description":"Danh sách phần đầu của các TabPane"},"title":{"description":"Tiêu đề của card"},"type":{"description":"Kiểu style của card, có thể đặt là `inner` hoặc không đặt"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"onTabChange":{"description":"Hàm callback khi chuyển tab"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Container để hiển thị thông tin." : "A container for displaying information."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nCard có thể dùng để hiển thị nội dung liên quan đến một chủ đề duy nhất. Nội dung có thể gồm nhiều phần tử với các kiểu và kích thước khác nhau.\n\n## Ví dụ" : "## When To Use\n\nA card can be used to display content related to a single subject. The content can consist of multiple elements of varying types and sizes.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="card-demo-basic" title="Basic card" of={BasicCard} code={Demo0Source}>
        <DocMarkdown>{vi ? "Card cơ bản gồm tiêu đề, nội dung và nội dung bổ sung ở góc. Hỗ trợ hai kích thước: `medium` và `small`." : "A basic card containing a title, content and an extra corner content. Supports two sizes: `medium` and `small`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-border-less" title="No border" of={NoBorder} code={Demo1Source}>
        <DocMarkdown>{vi ? "Card không viền trên nền xám." : "A borderless card on a gray background."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-simple" title="Simple card" of={SimpleCard} code={Demo2Source}>
        <DocMarkdown>{vi ? "Card đơn giản chỉ có vùng nội dung." : "A simple card only containing a content area."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-flexible-content" title="Customized content" of={CustomizedContent} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng `Card.Meta` để hỗ trợ nội dung linh hoạt hơn." : "You can use `Card.Meta` to support more flexible content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-in-column" title="Card in column" of={CardInColumn} code={Demo4Source}>
        <DocMarkdown>{vi ? "Card thường kết hợp với layout cột dạng lưới ở trang tổng quan." : "Cards usually cooperate with grid column layout in overview page."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-loading" title="Loading card" of={LoadingCard} code={Demo5Source}>
        <DocMarkdown>{vi ? "Hiển thị chỉ báo đang tải trong khi nội dung của card đang được lấy về." : "Shows a loading indicator while the contents of the card is being fetched."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-grid-card" title="Grid card" of={GridCard} code={Demo6Source}>
        <DocMarkdown>{vi ? "Nội dung card dạng lưới." : "Grid style card content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-inner" title="Inner card" of={InnerCard} code={Demo7Source}>
        <DocMarkdown>{vi ? "Có thể đặt bên trong card thông thường để hiển thị thông tin có cấu trúc nhiều cấp." : "It can be placed inside the ordinary card to display the information of the multilevel structure."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-tabs" title="With tabs" of={WithTabs} code={Demo8Source}>
        <DocMarkdown>{vi ? "Có thể chứa thêm nhiều nội dung." : "More content can be hosted."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-meta" title="Support more content configuration" of={SupportMoreContentConfiguration} code={Demo9Source}>
        <DocMarkdown>{vi ? "Card hỗ trợ `cover`, `avatar`, `title` và `description`." : "A Card that supports `cover`, `avatar`, `title` and `description`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="card-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Card bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Card by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{["## API\n\n", "```jsx\n<Card title=\"Card title\">Card content</Card>\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Danh sách hành động, hiển thị ở cuối Card | Array&lt;ReactNode> | - | × |\n| activeTabKey | Key của TabPane hiện tại | string | - | × |\n| variant | Các variant của Card | `outlined` \\| `borderless` | `outlined` | ✓ |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| cover | Ảnh bìa của card | ReactNode | - | × |\n| defaultActiveTabKey | Key của TabPane được kích hoạt ban đầu, nếu chưa đặt `activeTabKey` | string | `The key of first tab` | × |\n| extra | Nội dung render ở góc trên bên phải của card | ReactNode | - | × |\n| hoverable | Nổi lên khi rê chuột vào card | boolean | false | × |\n| loading | Hiển thị chỉ báo đang tải trong khi nội dung của card đang được lấy về | boolean | false | × |\n| size | Kích thước của card | `medium` \\| `small` | `medium` | × |\n| tabBarExtraContent | Nội dung bổ sung trong thanh tab | ReactNode | - | × |\n| tabList | Danh sách phần đầu của các TabPane | TabItemType[] | - | × |\n| tabProps | Tabs | - | - | × |\n| title | Tiêu đề của card | ReactNode | - | × |\n| type | Kiểu style của card, có thể đặt là `inner` hoặc không đặt | string | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onTabChange | Hàm callback khi chuyển tab | (key) => void | - | × |\n\n### Card.Grid\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --------- | ------------------------------- | ------- | ------- |\n| hoverable | Nổi lên khi rê chuột vào card grid | boolean | true |\n\n### Card.Meta\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| avatar | Avatar hoặc icon | ReactNode | - | × |\n| description | Nội dung mô tả | ReactNode | - | × |\n| title | Nội dung tiêu đề | ReactNode | - | × |\n\n## Semantic DOM\n\n### Card" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | The action list, shows at the bottom of the Card | Array&lt;ReactNode> | - | × |\n| activeTabKey | Current TabPane's key | string | - | × |\n| variant | Variants of Card | `outlined` \\| `borderless` | `outlined` | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| cover | Card cover | ReactNode | - | × |\n| defaultActiveTabKey | Initial active TabPane's key, if `activeTabKey` is not set | string | `The key of first tab` | × |\n| extra | Content to render in the top-right corner of the card | ReactNode | - | × |\n| hoverable | Lift up when hovering card | boolean | false | × |\n| loading | Shows a loading indicator while the contents of the card are being fetched | boolean | false | × |\n| size | Size of card | `medium` \\| `small` | `medium` | × |\n| tabBarExtraContent | Extra content in tab bar | ReactNode | - | × |\n| tabList | List of TabPane's head | TabItemType[] | - | × |\n| tabProps | Tabs | - | - | × |\n| title | Card title | ReactNode | - | × |\n| type | Card style type, can be set to `inner` or not set | string | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onTabChange | Callback when tab is switched | (key) => void | - | × |\n\n### Card.Grid\n\n| Property | Description | Type | Default |\n| --------- | ------------------------------- | ------- | ------- |\n| hoverable | Lift up when hovering card grid | boolean | true |\n\n### Card.Meta\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| avatar | Avatar or icon | ReactNode | - | × |\n| description | Description content | ReactNode | - | × |\n| title | Title content | ReactNode | - | × |\n\n## Semantic DOM\n\n### Card"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"### Card.Meta"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Card" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Card",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Container để hiển thị thông tin." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Card title","children":"Card content","style":{"width":300}},
  argTypes: {"actions":{"description":"The action list, shows at the bottom of the Card","table":{"type":{"summary":"Array<ReactNode>"}},"control":false},"activeTabKey":{"description":"Current TabPane's key","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"variant":{"description":"Variants of Card","table":{"type":{"summary":"outlined | borderless"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless"]},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"cover":{"description":"Card cover","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"defaultActiveTabKey":{"description":"Initial active TabPane's key, if `activeTabKey` is not set","table":{"type":{"summary":"string"},"defaultValue":{"summary":"The key of first tab"}},"control":{"type":"text"}},"extra":{"description":"Content to render in the top-right corner of the card","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"hoverable":{"description":"Lift up when hovering card","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"loading":{"description":"Shows a loading indicator while the contents of the card are being fetched","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"size":{"description":"Size of card","table":{"type":{"summary":"medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["medium","small"]},"tabBarExtraContent":{"description":"Extra content in tab bar","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"tabList":{"description":"List of TabPane's head","table":{"type":{"summary":"TabItemType[]"}},"control":{"type":"object"}},"tabProps":{"description":"Tabs","table":{"type":{"summary":"-"}},"control":false},"title":{"description":"Card title","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"type":{"description":"Card style type, can be set to `inner` or not set","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"onTabChange":{"description":"Callback when tab is switched","table":{"type":{"summary":"(key) => void"}},"action":"onTabChange"}},
  render: (args) => <Card {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Card, 'Card']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic card */
export const BasicCard: Story = {
  name: "Basic card",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Card cơ bản gồm tiêu đề, nội dung và nội dung bổ sung ở góc. Hỗ trợ hai kích thước: `medium` và `small`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** No border */
export const NoBorder: Story = {
  name: "No border",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Card không viền trên nền xám." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Simple card */
export const SimpleCard: Story = {
  name: "Simple card",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Card đơn giản chỉ có vùng nội dung." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Customized content */
export const CustomizedContent: Story = {
  name: "Customized content",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng `Card.Meta` để hỗ trợ nội dung linh hoạt hơn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Card in column */
export const CardInColumn: Story = {
  name: "Card in column",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Card thường kết hợp với layout cột dạng lưới ở trang tổng quan." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Loading card */
export const LoadingCard: Story = {
  name: "Loading card",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị chỉ báo đang tải trong khi nội dung của card đang được lấy về." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Grid card */
export const GridCard: Story = {
  name: "Grid card",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Nội dung card dạng lưới." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Inner card */
export const InnerCard: Story = {
  name: "Inner card",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Có thể đặt bên trong card thông thường để hiển thị thông tin có cấu trúc nhiều cấp." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** With tabs */
export const WithTabs: Story = {
  name: "With tabs",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Có thể chứa thêm nhiều nội dung." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Support more content configuration */
export const SupportMoreContentConfiguration: Story = {
  name: "Support more content configuration",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Card hỗ trợ `cover`, `avatar`, `title` và `description`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Card bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
