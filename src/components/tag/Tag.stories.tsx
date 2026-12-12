// Docs page and examples: tag. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Tag } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/colorful"
import Demo1Source from "./demo/colorful.tsx?raw"
import Demo2 from "./demo/control"
import Demo2Source from "./demo/control.tsx?raw"
import Demo3 from "./demo/checkable"
import Demo3Source from "./demo/checkable.tsx?raw"
import Demo4 from "./demo/animation"
import Demo4Source from "./demo/animation.tsx?raw"
import Demo5 from "./demo/icon"
import Demo5Source from "./demo/icon.tsx?raw"
import Demo6 from "./demo/status"
import Demo6Source from "./demo/status.tsx?raw"
import Demo7 from "./demo/draggable"
import Demo7Source from "./demo/draggable.tsx?raw"
import Demo8 from "./demo/style-class"
import Demo8Source from "./demo/style-class.tsx?raw"
import Demo9 from "./demo/_semantic"
import Demo10 from "./demo/_semantic_group"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"closeIcon":{"description":"Icon đóng tuỳ chỉnh. Nút đóng sẽ bị ẩn khi đặt là `null` hoặc `false`"},"color":{"description":"Màu của Tag"},"disabled":{"description":"Tag có bị vô hiệu hoá hay không"},"href":{"description":"Địa chỉ chuyển tới khi nhấn; khi chỉ định thuộc tính này, component `tag` sẽ được render thành thẻ `<a>`"},"icon":{"description":"Đặt icon của tag"},"onClose":{"description":"Hàm callback được gọi khi tag đóng (có thể chặn bằng `e.preventDefault()`)"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"target":{"description":"Giống thuộc tính target của thẻ a, có tác dụng khi chỉ định href"},"variant":{"description":"Variant của tag"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để đánh dấu và phân loại." : "Used for marking and categorization."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Dùng để gắn tag theo chiều hoặc thuộc tính.\n\n- Khi cần phân loại.\n\n## Ví dụ" : "## When To Use\n\n- It can be used to tag by dimension or property.\n\n- When categorizing.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tag-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng Tag cơ bản. Tag có thể đóng được và có thể tuỳ chỉnh nút đóng bằng thuộc tính `closeIcon`; khi `closeIcon` đặt là `true` sẽ hiển thị nút đóng mặc định. Tag có thể đóng hỗ trợ sự kiện `onClose`." : "Usage of basic Tag, and it could be closable and customize close button by set `closeIcon` property, will display default close button when `closeIcon` is setting to `true`. Closable Tag supports `onClose` events."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-colorful" title="Colorful Tag" of={ColorfulTag} code={Demo1Source}>
        <DocMarkdown>{vi ? "Chúng tôi cài sẵn một loạt style tag nhiều màu để dùng trong các tình huống khác nhau. Bạn cũng có thể đặt chuỗi màu hex để dùng màu tuỳ chỉnh." : "We preset a series of colorful tag styles for use in different situations. You can also set it to a hex color string for custom color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-control" title="Add & Remove Dynamically" of={AddRemoveDynamically} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tạo một nhóm Tag từ mảng, có thể thêm và xoá động." : "Generating a set of Tags by array, you can add and remove dynamically."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-checkable" title="Checkable" of={Checkable} code={Demo3Source}>
        <DocMarkdown>{vi ? "`CheckableTag` hoạt động giống Checkbox, nhấn vào để đổi trạng thái chọn. `CheckableTagGroup` cung cấp chức năng tương tự `CheckboxGroup` hoặc `RadioGroup`.\n\n> `CheckableTag` là component hoàn toàn được điều khiển (controlled) và không có chế độ uncontrolled." : "`CheckableTag` works like Checkbox, click it to toggle checked state. `CheckableTagGroup` provides function that is similar to `CheckboxGroup` or `RadioGroup`.\n\n> `CheckableTag` is absolute controlled component and has no uncontrolled mode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-animation" title="Animate" of={Animate} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tạo animation cho Tag bằng [motion](https://motion.dev/)." : "Animating the Tag by using [motion](https://motion.dev/)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>motion</code></p>
      </DemoBox>
      <DemoBox id="tag-demo-icon" title="Icon" of={Icon} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể thêm icon tuỳ chỉnh vào tag qua prop `icon`. CheckableTag cũng nhận prop `icon`.\n\nNếu cần kiểm soát vị trí icon, hãy dùng trực tiếp component `<XXXIcon />` trong `children` thay vì prop `icon`.\n\n`icon` cũng nhận một phần tử `<svg>` thuần từ thư viện icon bên thứ ba. Icon luôn được căn giữa theo chiều dọc với nhãn dù kích thước tính bằng `em` hay `px`." : "You can add a custom icon to the tag via the `icon` prop. CheckableTag also accepts `icon`.\n\nIf you need to control the icon position, please use the `<XXXIcon />` component directly in `children` instead of the `icon` prop.\n\n`icon` also accepts a bare `<svg>` element from a third-party icon library. It stays vertically centred with the label whether it is sized in `em` or in `px`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-status" title="Status Tag" of={StatusTag} code={Demo6Source}>
        <DocMarkdown>{vi ? "Chúng tôi cài sẵn năm màu khác nhau, bạn có thể đặt thuộc tính color như `success`,`processing`,`error`,`default` và `warning` để biểu thị trạng thái cụ thể." : "We preset five different colors, you can set color property such as `success`,`processing`,`error`,`default` and `warning` to indicate specific status."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tag-demo-draggable" title="Draggable Tag" of={DraggableTag} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tag có thể kéo thả bằng [dnd kit](https://dndkit.com)." : "Draggable tags using [dnd kit](https://dndkit.com)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/sortable</code></p>
      </DemoBox>
      <DemoBox id="tag-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tag bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Tag by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Tag\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closeIcon | Icon đóng tuỳ chỉnh. Nút đóng sẽ bị ẩn khi đặt là `null` hoặc `false` | ReactNode | false | ✓ |\n| color | Màu của Tag | string | `default` when `variant=\"solid\"` | × |\n| disabled | Tag có bị vô hiệu hoá hay không | boolean | false | × |\n| href | Địa chỉ chuyển tới khi nhấn; khi chỉ định thuộc tính này, component `tag` sẽ được render thành thẻ `<a>` | string | - | × |\n| icon | Đặt icon của tag | ReactNode | - | × |\n| onClose | Hàm callback được gọi khi tag đóng (có thể chặn bằng `e.preventDefault()`) | (e: React.MouseEvent&lt;HTMLElement, MouseEvent>) => void | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| target | Giống thuộc tính target của thẻ a, có tác dụng khi chỉ định href | string | - | × |\n| variant | Variant của tag | `'filled' \\| 'solid' \\| 'outlined'` | `'filled'` | ✓ |\n\n### Tag.CheckableTag\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| checked | Trạng thái được chọn của Tag | boolean | false |\n| icon | Đặt icon của tag | ReactNode | - |\n| onChange | Hàm callback được gọi khi Tag được chọn/bỏ chọn | (checked) => void | - |\n\n### Tag.CheckableTagGroup\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#tagcheckabletaggroup), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#tagcheckabletaggroup), string> | - |\n| defaultValue | Giá trị ban đầu | `string \\| number \\| Array<string \\| number> \\| null` | - |\n| disabled | Vô hiệu hoá việc chọn/bỏ chọn | `boolean` | - |\n| multiple | Chế độ chọn nhiều | `boolean` | - |\n| options | Danh sách tuỳ chọn. Tuỳ chọn dạng object hỗ trợ `className` và `style` riêng cho từng mục. | `Array<{ className?: string; label: ReactNode; style?: CSSProperties; value: string \\| number } \\| string \\| number>` | - |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#tagcheckabletaggroup), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#tagcheckabletaggroup), CSSProperties> | - |\n| value | Giá trị của tag đang được chọn | `string \\| number \\| Array<string \\| number> \\| null` | - |\n| onChange | Hàm callback khi Tag được chọn/bỏ chọn | `(value: string \\| number \\| Array<string \\| number> \\| null) => void` | - |\n\n## Semantic DOM\n\n### Tag" : "## API\n\n### Tag\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closeIcon | Custom close icon. Close button will be hidden when setting to `null` or `false` | ReactNode | false | ✓ |\n| color | Color of the Tag | string | `default` when `variant=\"solid\"` | × |\n| disabled | Whether the tag is disabled | boolean | false | × |\n| href | The address to jump when clicking, when this property is specified, the `tag` component will be rendered as an `<a>` tag | string | - | × |\n| icon | Set the icon of tag | ReactNode | - | × |\n| onClose | Callback executed when tag is closed (can be prevented by `e.preventDefault()`) | (e: React.MouseEvent&lt;HTMLElement, MouseEvent>) => void | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| target | Same as target attribute of a, works when href is specified | string | - | × |\n| variant | Variant of the tag | `'filled' \\| 'solid' \\| 'outlined'` | `'filled'` | ✓ |\n\n### Tag.CheckableTag\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| checked | Checked status of Tag | boolean | false |\n| icon | Set the icon of tag | ReactNode | - |\n| onChange | Callback executed when Tag is checked/unchecked | (checked) => void | - |\n\n### Tag.CheckableTagGroup\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#tagcheckabletaggroup), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#tagcheckabletaggroup), string> | - |\n| defaultValue | Initial value | `string \\| number \\| Array<string \\| number> \\| null` | - |\n| disabled | Disable check/uncheck | `boolean` | - |\n| multiple | Multiple select mode | `boolean` | - |\n| options | Option list. Object options support per-item `className` and `style`. | `Array<{ className?: string; label: ReactNode; style?: CSSProperties; value: string \\| number } \\| string \\| number>` | - |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#tagcheckabletaggroup), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#tagcheckabletaggroup), CSSProperties> | - |\n| value | Value of checked tag(s) | `string \\| number \\| Array<string \\| number> \\| null` | - |\n| onChange | Callback when Tag is checked/unchecked | `(value: string \\| number \\| Array<string \\| number> \\| null) => void` | - |\n\n## Semantic DOM\n\n### Tag"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo9 /></div></DocUnstyled>
      <DocMarkdown>{"### Tag.CheckableTagGroup"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo10 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Tag" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Tag",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để đánh dấu và phân loại." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"Tag","color":"geekblue"},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"closeIcon":{"description":"Custom close icon. Close button will be hidden when setting to `null` or `false`","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"false"}},"control":{"type":"text"}},"color":{"description":"Color of the Tag","table":{"type":{"summary":"string"},"defaultValue":{"summary":"default when variant=\"solid\""}},"control":{"type":"text"}},"disabled":{"description":"Whether the tag is disabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"href":{"description":"The address to jump when clicking, when this property is specified, the `tag` component will be rendered as an `<a>` tag","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"icon":{"description":"Set the icon of tag","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"onClose":{"description":"Callback executed when tag is closed (can be prevented by `e.preventDefault()`)","table":{"type":{"summary":"(e: React.MouseEvent<HTMLElement, MouseEvent>) => void"}},"action":"onClose"},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"target":{"description":"Same as target attribute of a, works when href is specified","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"variant":{"description":"Variant of the tag","table":{"type":{"summary":"'filled' | 'solid' | 'outlined'"},"defaultValue":{"summary":"'filled'"}},"control":false}},
  render: (args) => <Tag {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Tag, 'Tag']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng Tag cơ bản. Tag có thể đóng được và có thể tuỳ chỉnh nút đóng bằng thuộc tính `closeIcon`; khi `closeIcon` đặt là `true` sẽ hiển thị nút đóng mặc định. Tag có thể đóng hỗ trợ sự kiện `onClose`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Colorful Tag */
export const ColorfulTag: Story = {
  name: "Colorful Tag",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Chúng tôi cài sẵn một loạt style tag nhiều màu để dùng trong các tình huống khác nhau. Bạn cũng có thể đặt chuỗi màu hex để dùng màu tuỳ chỉnh." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Add & Remove Dynamically */
export const AddRemoveDynamically: Story = {
  name: "Add & Remove Dynamically",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tạo một nhóm Tag từ mảng, có thể thêm và xoá động." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Checkable */
export const Checkable: Story = {
  name: "Checkable",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "`CheckableTag` hoạt động giống Checkbox, nhấn vào để đổi trạng thái chọn. `CheckableTagGroup` cung cấp chức năng tương tự `CheckboxGroup` hoặc `RadioGroup`.\n\n> `CheckableTag` là component hoàn toàn được điều khiển (controlled) và không có chế độ uncontrolled." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Animate */
export const Animate: Story = {
  name: "Animate",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tạo animation cho Tag bằng [motion](https://motion.dev/)." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Icon */
export const Icon: Story = {
  name: "Icon",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể thêm icon tuỳ chỉnh vào tag qua prop `icon`. CheckableTag cũng nhận prop `icon`.\n\nNếu cần kiểm soát vị trí icon, hãy dùng trực tiếp component `<XXXIcon />` trong `children` thay vì prop `icon`.\n\n`icon` cũng nhận một phần tử `<svg>` thuần từ thư viện icon bên thứ ba. Icon luôn được căn giữa theo chiều dọc với nhãn dù kích thước tính bằng `em` hay `px`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Status Tag */
export const StatusTag: Story = {
  name: "Status Tag",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Chúng tôi cài sẵn năm màu khác nhau, bạn có thể đặt thuộc tính color như `success`,`processing`,`error`,`default` và `warning` để biểu thị trạng thái cụ thể." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Draggable Tag */
export const DraggableTag: Story = {
  name: "Draggable Tag",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tag có thể kéo thả bằng [dnd kit](https://dndkit.com)." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tag bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}
