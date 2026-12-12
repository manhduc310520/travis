// Docs page and examples: divider. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Divider } from '@fabi/ui'
import Demo0 from "./demo/horizontal"
import Demo0Source from "./demo/horizontal.tsx?raw"
import Demo1 from "./demo/with-text"
import Demo1Source from "./demo/with-text.tsx?raw"
import Demo2 from "./demo/size"
import Demo2Source from "./demo/size.tsx?raw"
import Demo3 from "./demo/plain"
import Demo3Source from "./demo/plain.tsx?raw"
import Demo4 from "./demo/vertical"
import Demo4Source from "./demo/vertical.tsx?raw"
import Demo5 from "./demo/variant"
import Demo5Source from "./demo/variant.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"children":{"description":"Tiêu đề bên trong"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"dashed":{"description":"Đường kẻ có phải nét đứt hay không"},"orientation":{"description":"Đường kẻ nằm ngang hay dọc"},"plain":{"description":"Hiển thị văn bản của Divider theo kiểu thường"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"size":{"description":"Kích thước của Divider. Chỉ có hiệu lực với bố cục ngang"},"titlePlacement":{"description":"Vị trí của tiêu đề bên trong Divider"},"variant":{"description":"Đường kẻ là nét đứt, chấm hay liền"},"vertical":{"description":"Hướng, cấu hình đồng thời với `orientation` thì ưu tiên `orientation`"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Đường phân cách dùng để ngăn cách các nội dung khác nhau." : "A divider line separates different content."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Phân chia các phần của một bài viết.\n- Phân cách văn bản và liên kết nằm cùng dòng, ví dụ cột thao tác của bảng.\n\n## Ví dụ" : "## When To Use\n\n- Divide sections of an article.\n- Divide inline text and links such as the operation column of table.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="divider-demo-horizontal" title="Horizontal" of={Horizontal} code={Demo0Source}>
        <DocMarkdown>{vi ? "Divider mặc định là `horizontal`. Bạn có thể thêm văn bản vào bên trong Divider." : "A Divider is `horizontal` by default. You can add text within Divider."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-with-text" title="Divider with title" of={DividerWithTitle} code={Demo1Source}>
        <DocMarkdown>{vi ? "Divider có tiêu đề bên trong, đặt `titlePlacement=\"start/end\"` để căn vị trí tiêu đề." : "Divider with inner title, set `titlePlacement=\"start/end\"` to align it."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-size" title="Set the spacing size of the divider" of={SetTheSpacingSizeOfTheDivider} code={Demo2Source}>
        <DocMarkdown>{vi ? "Kích thước khoảng cách." : "The size of the spacing."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-plain" title="Text without heading style" of={TextWithoutHeadingStyle} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng kiểu chữ không phải heading cho văn bản của Divider bằng cách đặt thuộc tính `plain`." : "You can use non-heading style of divider text by setting the `plain` property."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-vertical" title="Vertical" of={Vertical} code={Demo4Source}>
        <DocMarkdown>{vi ? "Dùng `orientation=\"vertical\"` hoặc `vertical` để chuyển Divider sang dạng dọc." : "Use `orientation=\"vertical\"` or `vertical` to make the divider vertical."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-variant" title="Variant" of={Variant} code={Demo5Source}>
        <DocMarkdown>{vi ? "Divider mặc định có variant là `solid`. Bạn có thể đổi sang `dashed` hoặc `dotted`." : "Divider is of `solid` variant by default. You can change that to either `dashed` or `dotted`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="divider-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Divider bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of divider by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| children | Tiêu đề bên trong | ReactNode | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dashed | Đường kẻ có phải nét đứt hay không | boolean | false | × |\n| orientation | Đường kẻ nằm ngang hay dọc | `horizontal` \\| `vertical` | `horizontal` | × |\n| plain | Hiển thị văn bản của Divider theo kiểu thường | boolean | false | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| size | Kích thước của Divider. Chỉ có hiệu lực với bố cục ngang | `small` \\| `medium` \\| `large` | - | × |\n| titlePlacement | Vị trí của tiêu đề bên trong Divider | `start` \\| `end` \\| `center` | `center` | × |\n| variant | Đường kẻ là nét đứt, chấm hay liền | `dashed` \\| `dotted` \\| `solid` | solid | × |\n| vertical | Hướng, cấu hình đồng thời với `orientation` thì ưu tiên `orientation` | boolean | false | × |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| children | The wrapped title | ReactNode | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dashed | Whether line is dashed | boolean | false | × |\n| orientation | Whether line is horizontal or vertical | `horizontal` \\| `vertical` | `horizontal` | × |\n| plain | Divider text show as plain style | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| size | The size of divider. Only valid for horizontal layout | `small` \\| `medium` \\| `large` | - | × |\n| titlePlacement | The position of title inside divider | `start` \\| `end` \\| `center` | `center` | × |\n| variant | Whether line is dashed, dotted or solid | `dashed` \\| `dotted` \\| `solid` | solid | × |\n| vertical | Orientation, Simultaneously configure with `orientation` and prioritize `orientation` | boolean | false | × |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo7 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Divider" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Layout/Divider",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Đường phân cách dùng để ngăn cách các nội dung khác nhau." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"Text"},
  argTypes: {"children":{"description":"The wrapped title","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"dashed":{"description":"Whether line is dashed","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"orientation":{"description":"Whether line is horizontal or vertical","table":{"type":{"summary":"horizontal | vertical"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"select"},"options":["horizontal","vertical"]},"plain":{"description":"Divider text show as plain style","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"size":{"description":"The size of divider. Only valid for horizontal layout","table":{"type":{"summary":"small | medium | large"}},"control":{"type":"select"},"options":["small","medium","large"]},"titlePlacement":{"description":"The position of title inside divider","table":{"type":{"summary":"start | end | center"},"defaultValue":{"summary":"center"}},"control":{"type":"select"},"options":["start","end","center"]},"variant":{"description":"Whether line is dashed, dotted or solid","table":{"type":{"summary":"dashed | dotted | solid"},"defaultValue":{"summary":"solid"}},"control":{"type":"select"},"options":["dashed","dotted","solid"]},"vertical":{"description":"Orientation, Simultaneously configure with `orientation` and prioritize `orientation`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}}},
  render: (args) => <Divider {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Divider, 'Divider']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Horizontal */
export const Horizontal: Story = {
  name: "Horizontal",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Divider mặc định là `horizontal`. Bạn có thể thêm văn bản vào bên trong Divider." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Divider with title */
export const DividerWithTitle: Story = {
  name: "Divider with title",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Divider có tiêu đề bên trong, đặt `titlePlacement=\"start/end\"` để căn vị trí tiêu đề." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Set the spacing size of the divider */
export const SetTheSpacingSizeOfTheDivider: Story = {
  name: "Set the spacing size of the divider",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Kích thước khoảng cách." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Text without heading style */
export const TextWithoutHeadingStyle: Story = {
  name: "Text without heading style",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng kiểu chữ không phải heading cho văn bản của Divider bằng cách đặt thuộc tính `plain`." },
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
      description: { story: "Dùng `orientation=\"vertical\"` hoặc `vertical` để chuyển Divider sang dạng dọc." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Variant */
export const Variant: Story = {
  name: "Variant",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Divider mặc định có variant là `solid`. Bạn có thể đổi sang `dashed` hoặc `dotted`." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Divider bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}
