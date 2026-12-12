// Docs page and examples: descriptions. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Descriptions } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/border"
import Demo1Source from "./demo/border.tsx?raw"
import Demo2 from "./demo/size"
import Demo2Source from "./demo/size.tsx?raw"
import Demo3 from "./demo/responsive"
import Demo3Source from "./demo/responsive.tsx?raw"
import Demo4 from "./demo/vertical"
import Demo4Source from "./demo/vertical.tsx?raw"
import Demo5 from "./demo/vertical-border"
import Demo5Source from "./demo/vertical-border.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/block"
import Demo7Source from "./demo/block.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"bordered":{"description":"Có hiển thị viền hay không"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"colon":{"description":"Thay đổi giá trị mặc định của prop `colon` của Descriptions.Item. Cho biết có hiển thị dấu hai chấm sau nhãn hay không"},"column":{"description":"Số lượng `DescriptionItems` trên một hàng, có thể là object (như `{ xs: 8, sm: 16, md: 24}`, nhưng phải có `bordered={true}`) hoặc một số"},"extra":{"description":"Vùng hành động của danh sách mô tả, đặt ở góc trên bên phải"},"items":{"description":"Mô tả nội dung của các mục trong danh sách"},"layout":{"description":"Định nghĩa layout của phần mô tả"},"size":{"description":"Đặt kích thước của danh sách. Có thể đặt là `medium`,`small`, hoặc để trống"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"title":{"description":"Tiêu đề của danh sách mô tả, đặt ở phía trên"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị nhiều trường chỉ đọc theo nhóm." : "Display multiple read-only fields in a group."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{[vi ? "## Khi nào dùng\n\nThường được hiển thị ở trang chi tiết.\n\n" : "## When To Use\n\nCommonly displayed on the details page.\n\n", "```tsx | pure\nconst items: DescriptionsProps['items'] = [\n  {\n    key: '1',\n    label: 'UserName',\n    children: <p>Zhou Maomao</p>,\n  },\n  {\n    key: '2',\n    label: 'Telephone',\n    children: <p>1810000000</p>,\n  },\n  {\n    key: '3',\n    label: 'Live',\n    children: <p>Hangzhou, Zhejiang</p>,\n  },\n  {\n    key: '4',\n    label: 'Remark',\n    children: <p>empty</p>,\n  },\n  {\n    key: '5',\n    label: 'Address',\n    children: <p>No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China</p>,\n  },\n];\n\n<Descriptions title=\"User Info\" items={items} />;\n```", vi ? "\n\n## Ví dụ" : "\n\n## Examples"].join('')}</DocMarkdown>
      <DemoBox id="descriptions-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "Simplest Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-border" title="border" of={Border} code={Demo1Source}>
        <DocMarkdown>{vi ? "Descriptions có viền và màu nền." : "Descriptions with border and background color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-size" title="Custom size" of={CustomSize} code={Demo2Source}>
        <DocMarkdown>{vi ? "Kích thước tuỳ chỉnh để vừa với nhiều loại container." : "Custom sizes to fit in a variety of containers."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-responsive" title="responsive" of={Responsive} code={Demo3Source}>
        <DocMarkdown>{vi ? "Cấu hình responsive giúp hiển thị hoàn hảo trên các thiết bị màn hình nhỏ." : "Responsive configuration enables perfect presentation on small screen devices."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-vertical" title="Vertical" of={Vertical} code={Demo4Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "Simplest Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-vertical-border" title="Vertical border" of={VerticalBorder} code={Demo5Source}>
        <DocMarkdown>{vi ? "Descriptions có viền và màu nền." : "Descriptions with border and background color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Descriptions bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Descriptions by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="descriptions-demo-block" title="row" of={Row} code={Demo7Source}>
        <DocMarkdown>{vi ? "Hiển thị trên toàn bộ dòng." : "Display of the entire line."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Descriptions\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| bordered | Có hiển thị viền hay không | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| colon | Thay đổi giá trị mặc định của prop `colon` của Descriptions.Item. Cho biết có hiển thị dấu hai chấm sau nhãn hay không | boolean | true | × |\n| column | Số lượng `DescriptionItems` trên một hàng, có thể là object (như `{ xs: 8, sm: 16, md: 24}`, nhưng phải có `bordered={true}`) hoặc một số | number \\| Record&lt;Breakpoint, number> | 3 | × |\n| extra | Vùng hành động của danh sách mô tả, đặt ở góc trên bên phải | ReactNode | - | × |\n| items | Mô tả nội dung của các mục trong danh sách | [DescriptionsItem](#descriptionitem)[] | - | × |\n| layout | Định nghĩa layout của phần mô tả | `horizontal` \\| `vertical` | `horizontal` | × |\n| size | Đặt kích thước của danh sách. Có thể đặt là `medium`,`small`, hoặc để trống | `large` \\| `medium` \\| `small` | `large` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| title | Tiêu đề của danh sách mô tả, đặt ở phía trên | ReactNode | - | × |\n\n### DescriptionItem\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| label | Phần mô tả của nội dung | ReactNode | - |\n| span | Số cột được bao gồm (`filled` lấp đầy phần còn lại của hàng hiện tại) | number \\| `filled` \\| Screens | 1 |\n\n> Số cột mà Description.Item chiếm (span). Span={2} chiếm độ rộng của hai DescriptionItem. Khi cấu hình đồng thời `style` và `labelStyle` (hoặc `contentStyle`), cả hai đều có tác dụng. Khi xung đột, cái sau sẽ ghi đè cái trước.\n\n## Semantic DOM" : "## API\n\n### Descriptions\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| bordered | Whether to display the border | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| colon | Change default props `colon` value of Descriptions.Item. Indicates whether the colon after the label is displayed | boolean | true | × |\n| column | The number of `DescriptionItems` in a row, could be an object (like `{ xs: 8, sm: 16, md: 24}`, but must have `bordered={true}`) or a number | number \\| Record&lt;Breakpoint, number> | 3 | × |\n| extra | The action area of the description list, placed at the top-right | ReactNode | - | × |\n| items | Describe the contents of the list item | [DescriptionsItem](#descriptionitem)[] | - | × |\n| layout | Define description layout | `horizontal` \\| `vertical` | `horizontal` | × |\n| size | Set the size of the list. Can be set to `medium`,`small`, or not filled | `large` \\| `medium` \\| `small` | `large` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| title | The title of the description list, placed at the top | ReactNode | - | × |\n\n### DescriptionItem\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| label | The description of the content | ReactNode | - |\n| span | The number of columns included(`filled` Fill the remaining part of the current row) | number \\| `filled` \\| Screens | 1 |\n\n> The number of span Description.Item. Span={2} takes up the width of two DescriptionItems. When both `style` and `labelStyle`(or `contentStyle`) configured, both of them will work. And next one will overwrite first when conflict.\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Descriptions" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Descriptions",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị nhiều trường chỉ đọc theo nhóm." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Restaurant","items":[{"key":"1","label":"Name","children":"FABi Kitchen"},{"key":"2","label":"Phone","children":"1810000000"},{"key":"3","label":"Address","children":"Hanoi, Vietnam"}]},
  argTypes: {"bordered":{"description":"Whether to display the border","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"colon":{"description":"Change default props `colon` value of Descriptions.Item. Indicates whether the colon after the label is displayed","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"column":{"description":"The number of `DescriptionItems` in a row, could be an object (like `{ xs: 8, sm: 16, md: 24}`, but must have `bordered={true}`) or a number","table":{"type":{"summary":"number | Record<Breakpoint, number>"},"defaultValue":{"summary":"3"}},"control":{"type":"object"}},"extra":{"description":"The action area of the description list, placed at the top-right","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"items":{"description":"Describe the contents of the list item","table":{"type":{"summary":"DescriptionsItem[]"}},"control":{"type":"object"}},"layout":{"description":"Define description layout","table":{"type":{"summary":"horizontal | vertical"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"select"},"options":["horizontal","vertical"]},"size":{"description":"Set the size of the list. Can be set to `medium`,`small`, or not filled","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"large"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"title":{"description":"The title of the description list, placed at the top","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}}},
  render: (args) => <Descriptions {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Descriptions, 'Descriptions']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** border */
export const Border: Story = {
  name: "border",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Descriptions có viền và màu nền." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Custom size */
export const CustomSize: Story = {
  name: "Custom size",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Kích thước tuỳ chỉnh để vừa với nhiều loại container." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** responsive */
export const Responsive: Story = {
  name: "responsive",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình responsive giúp hiển thị hoàn hảo trên các thiết bị màn hình nhỏ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Vertical */
export const Vertical: Story = {
  name: "Vertical",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Vertical border */
export const VerticalBorder: Story = {
  name: "Vertical border",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Descriptions có viền và màu nền." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Descriptions bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** row */
export const Row: Story = {
  name: "row",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị trên toàn bộ dòng." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
