// Docs page and examples: slider. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Slider } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/input-number"
import Demo1Source from "./demo/input-number.tsx?raw"
import Demo2 from "./demo/icon-slider"
import Demo2Source from "./demo/icon-slider.tsx?raw"
import Demo3 from "./demo/tip-formatter"
import Demo3Source from "./demo/tip-formatter.tsx?raw"
import Demo4 from "./demo/event"
import Demo4Source from "./demo/event.tsx?raw"
import Demo5 from "./demo/mark"
import Demo5Source from "./demo/mark.tsx?raw"
import Demo6 from "./demo/vertical"
import Demo6Source from "./demo/vertical.tsx?raw"
import Demo7 from "./demo/show-tooltip"
import Demo7Source from "./demo/show-tooltip.tsx?raw"
import Demo8 from "./demo/reverse"
import Demo8Source from "./demo/reverse.tsx?raw"
import Demo9 from "./demo/draggableTrack"
import Demo9Source from "./demo/draggableTrack.tsx?raw"
import Demo10 from "./demo/multiple"
import Demo10Source from "./demo/multiple.tsx?raw"
import Demo11 from "./demo/editable"
import Demo11Source from "./demo/editable.tsx?raw"
import Demo12 from "./demo/disabled-handle"
import Demo12Source from "./demo/disabled-handle.tsx?raw"
import Demo13 from "./demo/style-class"
import Demo13Source from "./demo/style-class.tsx?raw"
import Demo14 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"defaultValue":{"description":"Giá trị mặc định của slider. Khi `range` là false thì dùng number, ngược lại dùng \\[number, number]"},"disabled":{"description":"Nếu true, slider sẽ không tương tác được. Prop này cũng có thể là một mảng để vô hiệu hoá các handle cụ thể trong chế độ range, ví dụ `[true, false, true]` vô hiệu hoá handle thứ nhất và thứ ba. Khi có bất kỳ handle nào được render bị vô hiệu hoá, chế độ `editable` sẽ bị tắt"},"keyboard":{"description":"Hỗ trợ dùng bàn phím để di chuyển handle"},"dots":{"description":"Thumb có chỉ được kéo đến các vạch chia hay không"},"included":{"description":"Có hiệu lực khi `marks` không null. True nghĩa là bao hàm, false nghĩa là ngang hàng"},"marks":{"description":"Các vạch chia của Slider. Kiểu của key phải là `number` và phải nằm trong khoảng đóng \\[min, max]. Mỗi mark có thể khai báo style riêng"},"max":{"description":"Giá trị lớn nhất mà slider có thể kéo tới"},"min":{"description":"Giá trị nhỏ nhất mà slider có thể kéo tới"},"orientation":{"description":"Hướng"},"range":{"description":"Bật chế độ hai thumb để chọn khoảng"},"reverse":{"description":"Đảo chiều component"},"step":{"description":"Bước nhảy giữa các giá trị của slider. Phải lớn hơn 0 và chia hết cho (max - min). Khi `step` là `null` và có `marks`, các điểm hợp lệ chỉ gồm các mark, `min` và `max`"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"tooltip":{"description":"Các props liên quan đến tooltip"},"value":{"description":"Giá trị của slider. Khi `range` là false thì dùng number, ngược lại dùng \\[number, number]"},"vertical":{"description":"Nếu true, slider sẽ nằm dọc. Khi tồn tại đồng thời với `orientation`, `orientation` được ưu tiên"},"onChangeComplete":{"description":"Được gọi khi `mouseup` hoặc `keyup` xảy ra"},"onChange":{"description":"Hàm callback được gọi khi người dùng thay đổi giá trị của slider"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component Slider dùng để hiển thị giá trị hiện tại và các khoảng trong một dải giá trị." : "A Slider component for displaying current value and intervals in range."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nDùng để nhập một giá trị trong một khoảng xác định.\n\n## Ví dụ" : "## When To Use\n\nUsed to input a value within a specified range.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="slider-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Slider cơ bản. Khi `range` là `true`, hiển thị ở chế độ hai thumb. Khi `disable` là `true`, slider sẽ không tương tác được." : "Basic slider. When `range` is `true`, display as dual thumb mode. When `disable` is `true`, the slider will not be interactable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-input-number" title="Slider with InputNumber" of={SliderWithInputNumber} code={Demo1Source}>
        <DocMarkdown>{vi ? "Đồng bộ với component InputNumber." : "Synchronize with InputNumber component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-icon-slider" title="Slider with icon" of={SliderWithIcon} code={Demo2Source}>
        <DocMarkdown>{vi ? "Bạn có thể thêm một icon bên cạnh slider để giúp nó có ý nghĩa hơn." : "You can add an icon beside the slider to make it meaningful."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>clsx</code></p>
      </DemoBox>
      <DemoBox id="slider-demo-tip-formatter" title="Customize tooltip" of={CustomizeTooltip} code={Demo3Source}>
        <DocMarkdown>{vi ? "Dùng `tooltip.formatter` để định dạng nội dung của `Tooltip`. Nếu `tooltip.formatter` là null thì ẩn Tooltip." : "Use `tooltip.formatter` to format content of `Tooltip`. If `tooltip.formatter` is null, hide it."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-event" title="Event" of={Event} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hàm callback `onChange` được gọi khi người dùng thay đổi giá trị của slider. Hàm callback `onChangeComplete` được gọi khi `mouseup` hoặc `keyup` xảy ra." : "The `onChange` callback function will fire when the user changes the slider's value. The `onChangeComplete` callback function will fire when `mouseup` or `keyup` fired."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-mark" title="Graduated slider" of={GraduatedSlider} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng thuộc tính `marks` để đánh dấu slider có vạch chia, dùng `value` hoặc `defaultValue` để chỉ định vị trí của thumb. Khi `included` là false, nghĩa là các thumb khác nhau có quan hệ ngang hàng. Khi `step` là null, các điểm hợp lệ chỉ gồm các mark, `min` và `max`." : "Using `marks` property to mark a graduated slider, use `value` or `defaultValue` to specify the position of thumb. When `included` is false, means that different thumbs are coordinative. when `step` is null, valid points will only be marks, `min` and `max`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-vertical" title="Vertical" of={Vertical} code={Demo6Source}>
        <DocMarkdown>{vi ? "Slider dọc." : "The vertical Slider."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-show-tooltip" title="Control visibility of Tooltip" of={ControlVisibilityOfTooltip} code={Demo7Source}>
        <DocMarkdown>{vi ? "Khi `tooltip.open` là `true`, ToolTip sẽ luôn hiển thị; nếu đặt `false` thì ToolTip sẽ không hiển thị, kể cả khi đang kéo hoặc di chuột qua." : "When `tooltip.open` is `true`, ToolTip will always show, if set to `false` the ToolTip will not show, even if dragging or hovering."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-reverse" title="Reverse" of={Reverse} code={Demo8Source}>
        <DocMarkdown>{vi ? "Dùng `reverse` để render slider theo chiều ngược lại." : "Using `reverse` to render slider reversely."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-draggabletrack" title="Draggable track" of={DraggableTrack} code={Demo9Source}>
        <DocMarkdown>{vi ? "Cho phép kéo thanh track của range bằng cách đặt `range.draggableTrack`." : "Make range track draggable by setting `range.draggableTrack`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-multiple" title="Multiple handles" of={MultipleHandles} code={Demo10Source}>
        <DocMarkdown>{vi ? "Kết hợp nhiều handle." : "Multiple handles combination."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-editable" title="Dynamic edit nodes" of={DynamicEditNodes} code={Demo11Source}>
        <DocMarkdown>{vi ? "Nhấn để thêm một node, kéo ra ngoài hoặc nhấn phím để xoá node." : "Click to add a node, drag out or press the key to delete the node."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-disabled-handle" title="Disabled per handle" of={DisabledPerHandle} code={Demo12Source}>
        <DocMarkdown>{vi ? "Đặt `disabled` là một mảng để vô hiệu hoá riêng từng handle trong chế độ range. Các handle bị vô hiệu hoá đóng vai trò là ranh giới di chuyển mà các handle khác không thể vượt qua." : "Set `disabled` to an array to individually disable specific handles in range mode. Disabled handles act as movement boundaries that other handles cannot cross."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="slider-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo13Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Slider bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Sliders by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Giá trị mặc định của slider. Khi `range` là false thì dùng number, ngược lại dùng \\[number, number] | number \\| \\[number, number] | 0 \\| \\[0, 0] | × |\n| disabled | Nếu true, slider sẽ không tương tác được. Prop này cũng có thể là một mảng để vô hiệu hoá các handle cụ thể trong chế độ range, ví dụ `[true, false, true]` vô hiệu hoá handle thứ nhất và thứ ba. Khi có bất kỳ handle nào được render bị vô hiệu hoá, chế độ `editable` sẽ bị tắt | boolean \\| boolean[] | false | × |\n| keyboard | Hỗ trợ dùng bàn phím để di chuyển handle | boolean | true | × |\n| dots | Thumb có chỉ được kéo đến các vạch chia hay không | boolean | false | × |\n| included | Có hiệu lực khi `marks` không null. True nghĩa là bao hàm, false nghĩa là ngang hàng | boolean | true | × |\n| marks | Các vạch chia của Slider. Kiểu của key phải là `number` và phải nằm trong khoảng đóng \\[min, max]. Mỗi mark có thể khai báo style riêng | object | { number: ReactNode } \\| { number: { style: CSSProperties, label: ReactNode } } | × |\n| max | Giá trị lớn nhất mà slider có thể kéo tới | number | 100 | × |\n| min | Giá trị nhỏ nhất mà slider có thể kéo tới | number | 0 | × |\n| orientation | Hướng | `horizontal` \\| `vertical` | `horizontal` | × |\n| range | Bật chế độ hai thumb để chọn khoảng | boolean \\| [range](#range) | false | × |\n| reverse | Đảo chiều component | boolean | false | × |\n| step | Bước nhảy giữa các giá trị của slider. Phải lớn hơn 0 và chia hết cho (max - min). Khi `step` là `null` và có `marks`, các điểm hợp lệ chỉ gồm các mark, `min` và `max` | number \\| null | 1 | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tooltip | Các props liên quan đến tooltip | [tooltip](#tooltip) | - | × |\n| value | Giá trị của slider. Khi `range` là false thì dùng number, ngược lại dùng \\[number, number] | number \\| \\[number, number] | - | × |\n| vertical | Nếu true, slider sẽ nằm dọc. Khi tồn tại đồng thời với `orientation`, `orientation` được ưu tiên | boolean | false | × |\n| onChangeComplete | Được gọi khi `mouseup` hoặc `keyup` xảy ra | (value) => void | - | × |\n| onChange | Hàm callback được gọi khi người dùng thay đổi giá trị của slider | (value) => void | - | × |\n\n### range\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| draggableTrack | Track của range có kéo được hay không | boolean | false |\n| editable | Chỉnh sửa node động. Không dùng được cùng `draggableTrack` | boolean | false |\n| minCount | Số node tối thiểu | number | 0 |\n| maxCount | Số node tối đa | number | - |\n\n### tooltip\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| autoAdjustOverflow | Có tự động điều chỉnh vị trí popup hay không | boolean | true |\n| open | Nếu true, Tooltip luôn hiển thị; nếu false, Tooltip không bao giờ hiển thị, kể cả khi đang kéo hoặc di chuột qua | boolean | - |\n| placement | Đặt vị trí hiển thị của Tooltip. Tham khảo Tooltip | string | - |\n| getPopupContainer | DOM container của Tooltip. Mặc định tạo một phần tử div trong body | (triggerNode) => HTMLElement | () => document.body |\n| formatter | Slider sẽ truyền giá trị của nó cho `formatter`, hiển thị giá trị đó trong Tooltip, và ẩn Tooltip khi giá trị trả về là null | value => ReactNode \\| null | IDENTITY |\n\n## Phương thức\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Nhận focus |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | The default value of the slider. When `range` is false, use number, otherwise, use \\[number, number] | number \\| \\[number, number] | 0 \\| \\[0, 0] | × |\n| disabled | If true, the slider will not be interactive. This prop can also be an array to disable specific handles in range mode, e.g. `[true, false, true]` disables first and third handles. When any rendered handle is disabled, `editable` mode will be disabled | boolean \\| boolean[] | false | × |\n| keyboard | Support using keyboard to move handlers | boolean | true | × |\n| dots | Whether the thumb can only be dragged to tick marks | boolean | false | × |\n| included | Takes effect when `marks` is not null. True means containment and false means coordinative | boolean | true | × |\n| marks | Tick marks of Slider. The type of key must be `number`, and must be in closed interval \\[min, max]. Each mark can declare its own style | object | { number: ReactNode } \\| { number: { style: CSSProperties, label: ReactNode } } | × |\n| max | The maximum value the slider can slide to | number | 100 | × |\n| min | The minimum value the slider can slide to | number | 0 | × |\n| orientation | Orientation | `horizontal` \\| `vertical` | `horizontal` | × |\n| range | Enable dual thumb mode for range selection | boolean \\| [range](#range) | false | × |\n| reverse | Reverse the component | boolean | false | × |\n| step | The granularity the slider can step through values. Must be greater than 0, and be divisible by (max - min). When `step` is `null` and `marks` exist, valid points will only be marks, `min` and `max` | number \\| null | 1 | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tooltip | The tooltip related props | [tooltip](#tooltip) | - | × |\n| value | The value of slider. When `range` is false, use number, otherwise, use \\[number, number] | number \\| \\[number, number] | - | × |\n| vertical | If true, the slider will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | false | × |\n| onChangeComplete | Fire when `mouseup` or `keyup` is fired | (value) => void | - | × |\n| onChange | Callback function that is fired when the user changes the slider's value | (value) => void | - | × |\n\n### range\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| draggableTrack | Whether range track can be dragged | boolean | false |\n| editable | Dynamic edit nodes. Cannot be used with `draggableTrack` | boolean | false |\n| minCount | The minimum count of nodes | number | 0 |\n| maxCount | The maximum count of nodes | number | - |\n\n### tooltip\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| autoAdjustOverflow | Whether to automatically adjust the popup position | boolean | true |\n| open | If true, Tooltip will always be visible; if false, it will never be visible, even when dragging or hovering | boolean | - |\n| placement | Set Tooltip display position. Ref Tooltip | string | - |\n| getPopupContainer | The DOM container of the Tooltip. The default behavior is to create a div element in the body | (triggerNode) => HTMLElement | () => document.body |\n| formatter | Slider will pass its value to `formatter`, display its value in Tooltip, and hide the Tooltip when the returned value is null | value => ReactNode \\| null | IDENTITY |\n\n## Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo14 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Slider" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Slider",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component Slider dùng để hiển thị giá trị hiện tại và các khoảng trong một dải giá trị." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"defaultValue":30,"style":{"width":240},"ariaLabelForHandle":"Slider"},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultValue":{"description":"The default value of the slider. When `range` is false, use number, otherwise, use \\[number, number]","table":{"type":{"summary":"number | [number, number]"},"defaultValue":{"summary":"0 | [0, 0]"}},"control":false},"disabled":{"description":"If true, the slider will not be interactive. This prop can also be an array to disable specific handles in range mode, e.g. `[true, false, true]` disables first and third handles. When any rendered handle is disabled, `editable` mode will be disabled","table":{"type":{"summary":"boolean | boolean[]"},"defaultValue":{"summary":"false"}},"control":{"type":"object"}},"keyboard":{"description":"Support using keyboard to move handlers","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"dots":{"description":"Whether the thumb can only be dragged to tick marks","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"included":{"description":"Takes effect when `marks` is not null. True means containment and false means coordinative","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"marks":{"description":"Tick marks of Slider. The type of key must be `number`, and must be in closed interval \\[min, max]. Each mark can declare its own style","table":{"type":{"summary":"object"},"defaultValue":{"summary":"{ number: ReactNode } | { number: { style: CSSProperties, label: ReactNode } }"}},"control":{"type":"object"}},"max":{"description":"The maximum value the slider can slide to","table":{"type":{"summary":"number"},"defaultValue":{"summary":"100"}},"control":{"type":"number"}},"min":{"description":"The minimum value the slider can slide to","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"orientation":{"description":"Orientation","table":{"type":{"summary":"horizontal | vertical"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"select"},"options":["horizontal","vertical"]},"range":{"description":"Enable dual thumb mode for range selection","table":{"type":{"summary":"boolean | range"},"defaultValue":{"summary":"false"}},"control":false},"reverse":{"description":"Reverse the component","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"step":{"description":"The granularity the slider can step through values. Must be greater than 0, and be divisible by (max - min). When `step` is `null` and `marks` exist, valid points will only be marks, `min` and `max`","table":{"type":{"summary":"number | null"},"defaultValue":{"summary":"1"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"tooltip":{"description":"The tooltip related props","table":{"type":{"summary":"tooltip"}},"control":false},"value":{"description":"The value of slider. When `range` is false, use number, otherwise, use \\[number, number]","table":{"type":{"summary":"number | [number, number]"}},"control":false},"vertical":{"description":"If true, the slider will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"onChangeComplete":{"description":"Fire when `mouseup` or `keyup` is fired","table":{"type":{"summary":"(value) => void"}},"action":"onChangeComplete"},"onChange":{"description":"Callback function that is fired when the user changes the slider's value","table":{"type":{"summary":"(value) => void"}},"action":"onChange"}},
  render: (args) => <Slider {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Slider, 'Slider']]).get(el.type) ?? 'Component'),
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
      description: { story: "Slider cơ bản. Khi `range` là `true`, hiển thị ở chế độ hai thumb. Khi `disable` là `true`, slider sẽ không tương tác được." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Slider with InputNumber */
export const SliderWithInputNumber: Story = {
  name: "Slider with InputNumber",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Đồng bộ với component InputNumber." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Slider with icon */
export const SliderWithIcon: Story = {
  name: "Slider with icon",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể thêm một icon bên cạnh slider để giúp nó có ý nghĩa hơn." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Customize tooltip */
export const CustomizeTooltip: Story = {
  name: "Customize tooltip",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Dùng `tooltip.formatter` để định dạng nội dung của `Tooltip`. Nếu `tooltip.formatter` là null thì ẩn Tooltip." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Event */
export const Event: Story = {
  name: "Event",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hàm callback `onChange` được gọi khi người dùng thay đổi giá trị của slider. Hàm callback `onChangeComplete` được gọi khi `mouseup` hoặc `keyup` xảy ra." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Graduated slider */
export const GraduatedSlider: Story = {
  name: "Graduated slider",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng thuộc tính `marks` để đánh dấu slider có vạch chia, dùng `value` hoặc `defaultValue` để chỉ định vị trí của thumb. Khi `included` là false, nghĩa là các thumb khác nhau có quan hệ ngang hàng. Khi `step` là null, các điểm hợp lệ chỉ gồm các mark, `min` và `max`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Vertical */
export const Vertical: Story = {
  name: "Vertical",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Slider dọc." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Control visibility of Tooltip */
export const ControlVisibilityOfTooltip: Story = {
  name: "Control visibility of Tooltip",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Khi `tooltip.open` là `true`, ToolTip sẽ luôn hiển thị; nếu đặt `false` thì ToolTip sẽ không hiển thị, kể cả khi đang kéo hoặc di chuột qua." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Reverse */
export const Reverse: Story = {
  name: "Reverse",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Dùng `reverse` để render slider theo chiều ngược lại." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Draggable track */
export const DraggableTrack: Story = {
  name: "Draggable track",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Cho phép kéo thanh track của range bằng cách đặt `range.draggableTrack`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Multiple handles */
export const MultipleHandles: Story = {
  name: "Multiple handles",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Kết hợp nhiều handle." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Dynamic edit nodes */
export const DynamicEditNodes: Story = {
  name: "Dynamic edit nodes",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Nhấn để thêm một node, kéo ra ngoài hoặc nhấn phím để xoá node." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Disabled per handle */
export const DisabledPerHandle: Story = {
  name: "Disabled per handle",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Đặt `disabled` là một mảng để vô hiệu hoá riêng từng handle trong chế độ range. Các handle bị vô hiệu hoá đóng vai trò là ranh giới di chuyển mà các handle khác không thể vượt qua." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Slider bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}
