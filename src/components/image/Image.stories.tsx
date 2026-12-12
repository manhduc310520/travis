// Docs page and examples: image. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Image } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/placeholder"
import Demo1Source from "./demo/placeholder.tsx?raw"
import Demo2 from "./demo/fallback"
import Demo2Source from "./demo/fallback.tsx?raw"
import Demo3 from "./demo/preview-group"
import Demo3Source from "./demo/preview-group.tsx?raw"
import Demo4 from "./demo/preview-group-visible"
import Demo4Source from "./demo/preview-group-visible.tsx?raw"
import Demo5 from "./demo/previewSrc"
import Demo5Source from "./demo/previewSrc.tsx?raw"
import Demo6 from "./demo/controlled-preview"
import Demo6Source from "./demo/controlled-preview.tsx?raw"
import Demo7 from "./demo/toolbarRender"
import Demo7Source from "./demo/toolbarRender.tsx?raw"
import Demo8 from "./demo/imageRender"
import Demo8Source from "./demo/imageRender.tsx?raw"
import Demo9 from "./demo/mask"
import Demo9Source from "./demo/mask.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/nested"
import Demo11Source from "./demo/nested.tsx?raw"
import Demo12 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"alt":{"description":"Mô tả ảnh"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"fallback":{"description":"URL dự phòng khi tải thất bại"},"height":{"description":"Chiều cao ảnh"},"placeholder":{"description":"Placeholder khi đang tải, hỗ trợ ReactNode hoặc object cấu hình"},"preview":{"description":"Cấu hình xem trước; đặt false để tắt"},"src":{"description":"URL ảnh"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"width":{"description":"Chiều rộng ảnh"},"onError":{"description":"Hàm callback khi xảy ra lỗi tải"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Ảnh có thể xem trước (preview)." : "Preview-able image."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần hiển thị hình ảnh.\n- Hiển thị khi tải ảnh lớn hoặc xử lý dự phòng khi tải thất bại.\n\n## Ví dụ" : "## When To Use\n\n- When you need to display pictures.\n- Display when loading a large image or fault tolerant handling when loading fail.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="image-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Nhấn vào ảnh để phóng to." : "Click the image to zoom in."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-placeholder" title="Progressive Loading" of={ProgressiveLoading} code={Demo1Source}>
        <DocMarkdown>{vi ? "Đặt placeholder qua prop `placeholder`. Khi `placeholder` là `{ progress: true }`, hiển thị animation tải kiểu mực màu nước; khi đặt là `{ progress: { percent: number } }`, hiển thị thanh tiến trình; bạn cũng có thể truyền một React node tuỳ chỉnh làm placeholder." : "Set placeholder via `placeholder` prop. When `placeholder` is `{ progress: true }`, it shows a watercolor ink loading animation; when set to `{ progress: { percent: number } }`, it shows a progress bar; you can also pass a custom React node as placeholder."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-fallback" title="Fault tolerant" of={FaultTolerant} code={Demo2Source}>
        <DocMarkdown>{vi ? "Hiển thị placeholder ảnh khi tải thất bại." : "Load failed to display image placeholder."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-preview-group" title="Multiple image preview" of={MultipleImagePreview} code={Demo3Source}>
        <DocMarkdown>{vi ? "Nhấn các nút chuyển trái và phải để xem trước nhiều ảnh." : "Click the left and right switch buttons to preview multiple images."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-preview-group-visible" title="Preview from one image" of={PreviewFromOneImage} code={Demo4Source}>
        <DocMarkdown>{vi ? "Xem trước cả bộ sưu tập từ một ảnh." : "Preview a collection from one image."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-previewsrc" title="Custom preview image" of={CustomPreviewImage} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt ảnh xem trước khác với ảnh hiển thị." : "You can set different preview image."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-controlled-preview" title="Controlled Preview" of={ControlledPreview} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể điều khiển việc xem trước (controlled)." : "You can make preview controlled."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-toolbarrender" title="Custom toolbar render" of={CustomToolbarRender} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh thanh công cụ và thêm nút để tải ảnh gốc hoặc tải ảnh đã lật và xoay." : "You can customize the toolbar and add a button for downloading the original image or downloading the flipped and rotated image."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-imagerender" title="Custom preview render" of={CustomPreviewRender} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh nội dung xem trước." : "You can customize the preview content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-mask" title="preview mask" of={PreviewMask} code={Demo9Source}>
        <DocMarkdown>{vi ? "Hiệu ứng mask." : "mask effect."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Image bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Image by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="image-demo-nested" title="nested" of={Nested} code={Demo11Source}>
        <DocMarkdown>{vi ? "Lồng trong modal" : "Nested in the modal"}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Image\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| alt | Mô tả ảnh | string | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| fallback | URL dự phòng khi tải thất bại | string | - | ✓ |\n| height | Chiều cao ảnh | string \\| number | - | × |\n| placeholder | Placeholder khi đang tải, hỗ trợ ReactNode hoặc object cấu hình | [PlaceholderType](#placeholdertype) | - | × |\n| preview | Cấu hình xem trước; đặt false để tắt | boolean \\| [PreviewType](#previewtype) | true | ✓ |\n| src | URL ảnh | string | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| width | Chiều rộng ảnh | string \\| number | - | × |\n| onError | Hàm callback khi xảy ra lỗi tải | (event: Event) => void | - | × |\n\nCác thuộc tính khác tham khảo [&lt;img>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#Attributes)\n\n### PlaceholderType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| progress | Cấu hình tiến trình, đặt `true` để hiển thị animation gradient, đặt `{ percent: number }` để hiển thị tiến trình, `render` để tuỳ chỉnh render | boolean \\| [ImageProgressConfig](#imageprogressconfig) | - |\n\n### ImageProgressConfig\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| percent | Giá trị tiến trình | number | - |\n| render | Tuỳ chỉnh render, nhận UI tiến trình mặc định và phần trăm | (progress: React.ReactNode, percent: number) => React.ReactNode | - |\n\n### PreviewType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| actionsRender | Tuỳ chỉnh render thanh công cụ | (originalNode: React.ReactElement, info: ToolbarRenderInfoType) => React.ReactNode | - |\n| closeIcon | Tuỳ chỉnh icon đóng | React.ReactNode | - |\n| cover | Tuỳ chỉnh mask xem trước | React.ReactNode \\| [CoverConfig](#coverconfig) | - |\n| focusTrap | Có giữ focus bên trong phần xem trước khi mở hay không | boolean | true |\n| getContainer | Chỉ định container để gắn phần xem trước; vẫn toàn màn hình; false thì gắn tại vị trí hiện tại | string \\| HTMLElement \\| (() => HTMLElement) \\| false | - |\n| imageRender | Tuỳ chỉnh nội dung xem trước | (originalNode: React.ReactElement, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo) }) => React.ReactNode | - |\n| mask | Hiệu ứng mask xem trước | boolean \\| { enabled?: boolean, blur?: boolean, closable?: boolean } | true |\n| maxScale | Tỷ lệ phóng đại tối đa | number | 50 |\n| minScale | Tỷ lệ phóng đại tối thiểu | number | 1 |\n| movable | Ảnh xem trước có kéo được hay không khi lớn hơn viewport | boolean | true |\n| open | Có hiển thị xem trước hay không | boolean | - |\n| rootClassName | Tên class của DOM gốc cho phần xem trước; áp dụng cho cả ảnh và wrapper xem trước | string | - |\n| scaleStep | Hệ số phóng đại mỗi bước là 1 + scaleStep | number | 0.5 |\n| src | src xem trước tuỳ chỉnh | string | - |\n| styles | Style tuỳ chỉnh cho cấu trúc semantic | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| wheel | Có bật phóng to bằng con lăn chuột hay không | boolean | true |\n| onOpenChange | Hàm callback khi trạng thái mở của phần xem trước thay đổi | (open: boolean) => void | - |\n| onTransform | Hàm callback khi phép biến đổi của phần xem trước thay đổi | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - |\n\n### PreviewGroup\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| fallback | URL dự phòng khi tải lỗi | string | - |\n| items | Mảng các mục xem trước | string[] \\| { src: string, crossOrigin: string, ... }[] | - |\n| preview | Cấu hình xem trước; đặt false để tắt | boolean \\| [PreviewGroupType](#previewgrouptype) | true |\n\n### PreviewGroupType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| actionsRender | Tuỳ chỉnh render thanh công cụ | (originalNode: React.ReactElement, info: ToolbarRenderInfoType) => React.ReactNode | - |\n| closeIcon | Tuỳ chỉnh icon đóng | React.ReactNode | - |\n| countRender | Tuỳ chỉnh render bộ đếm xem trước | (current: number, total: number) => React.ReactNode | - |\n| focusTrap | Có giữ focus bên trong phần xem trước khi mở hay không | boolean | true |\n| current | Chỉ số của ảnh xem trước hiện tại | number | - |\n| getContainer | Chỉ định container để gắn phần xem trước; vẫn toàn màn hình; false thì gắn tại vị trí hiện tại | string \\| HTMLElement \\| (() => HTMLElement) \\| false | - |\n| imageRender | Tuỳ chỉnh nội dung xem trước | (originalNode: React.ReactElement, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo), current: number }) => React.ReactNode | - |\n| mask | Hiệu ứng mask xem trước | boolean \\| { enabled?: boolean, blur?: boolean, closable?: boolean } | true |\n| minScale | Tỷ lệ phóng đại tối thiểu | number | 1 |\n| maxScale | Tỷ lệ phóng đại tối đa | number | 50 |\n| movable | Ảnh xem trước có kéo được hay không khi lớn hơn viewport | boolean | true |\n| open | Có hiển thị xem trước hay không | boolean | - |\n| styles | Style tuỳ chỉnh cho cấu trúc semantic | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| wheel | Có bật phóng to bằng con lăn chuột hay không | boolean | true |\n| scaleStep | Hệ số phóng đại mỗi bước là 1 + scaleStep | number | 0.5 |\n| onOpenChange | Hàm callback khi trạng thái mở của phần xem trước thay đổi, kèm chỉ số ảnh xem trước hiện tại | (open: boolean, info: { current: number }) => void | - |\n| onChange | Hàm callback khi đổi ảnh xem trước | (current: number, prevCurrent: number) => void | - |\n| onTransform | Hàm callback khi phép biến đổi của phần xem trước thay đổi | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - |\n\n## Interface\n\n### TransformType\n\n" : "## API\n\n### Image\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| alt | Image description | string | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| fallback | Fallback URL when load fails | string | - | ✓ |\n| height | Image height | string \\| number | - | × |\n| placeholder | Loading placeholder, supports ReactNode or config object | [PlaceholderType](#placeholdertype) | - | × |\n| preview | Preview configuration; set to false to disable | boolean \\| [PreviewType](#previewtype) | true | ✓ |\n| src | Image URL | string | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| width | Image width | string \\| number | - | × |\n| onError | Callback when loading error occurs | (event: Event) => void | - | × |\n\nOther Property ref [&lt;img>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#Attributes)\n\n### PlaceholderType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| progress | Progress config, set to `true` to show gradient animation, set `{ percent: number }` to show progress, `render` for custom rendering | boolean \\| [ImageProgressConfig](#imageprogressconfig) | - |\n\n### ImageProgressConfig\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| percent | Progress value | number | - |\n| render | Custom rendering, receives default progress UI and percentage | (progress: React.ReactNode, percent: number) => React.ReactNode | - |\n\n### PreviewType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| actionsRender | Custom toolbar render | (originalNode: React.ReactElement, info: ToolbarRenderInfoType) => React.ReactNode | - |\n| closeIcon | Custom close icon | React.ReactNode | - |\n| cover | Custom preview mask | React.ReactNode \\| [CoverConfig](#coverconfig) | - |\n| focusTrap | Whether to trap focus within the preview when open | boolean | true |\n| getContainer | Specify container for preview mounting; still full screen; false mounts at current location | string \\| HTMLElement \\| (() => HTMLElement) \\| false | - |\n| imageRender | Custom preview content | (originalNode: React.ReactElement, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo) }) => React.ReactNode | - |\n| mask | preview mask effect | boolean \\| { enabled?: boolean, blur?: boolean, closable?: boolean } | true |\n| maxScale | Maximum zoom scale | number | 50 |\n| minScale | Minimum zoom scale | number | 1 |\n| movable | Whether the preview image can be dragged when it is larger than the viewport | boolean | true |\n| open | Whether to display preview | boolean | - |\n| rootClassName | Root DOM class name for preview; applies to both image and preview wrapper | string | - |\n| scaleStep | Each step's zoom multiplier is 1 + scaleStep | number | 0.5 |\n| src | Custom preview src | string | - |\n| styles | Custom semantic structure styles | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| wheel | Whether to enable mouse wheel zoom | boolean | true |\n| onOpenChange | Callback when preview open state changes | (open: boolean) => void | - |\n| onTransform | Callback for preview transform changes | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - |\n\n### PreviewGroup\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| fallback | Fallback URL for load error | string | - |\n| items | Array of preview items | string[] \\| { src: string, crossOrigin: string, ... }[] | - |\n| preview | Preview configuration; disable by setting to false | boolean \\| [PreviewGroupType](#previewgrouptype) | true |\n\n### PreviewGroupType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| actionsRender | Custom toolbar render | (originalNode: React.ReactElement, info: ToolbarRenderInfoType) => React.ReactNode | - |\n| closeIcon | Custom close icon | React.ReactNode | - |\n| countRender | Custom preview count render | (current: number, total: number) => React.ReactNode | - |\n| focusTrap | Whether to trap focus within the preview when open | boolean | true |\n| current | Index of the current preview image | number | - |\n| getContainer | Specify container for preview mounting; still full screen; false mounts at current location | string \\| HTMLElement \\| (() => HTMLElement) \\| false | - |\n| imageRender | Custom preview content | (originalNode: React.ReactElement, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo), current: number }) => React.ReactNode | - |\n| mask | preview mask effect | boolean \\| { enabled?: boolean, blur?: boolean, closable?: boolean } | true |\n| minScale | Minimum zoom scale | number | 1 |\n| maxScale | Maximum zoom scale | number | 50 |\n| movable | Whether the preview image can be dragged when it is larger than the viewport | boolean | true |\n| open | Whether to display preview | boolean | - |\n| styles | Custom semantic structure styles | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| wheel | Whether to enable mouse wheel zoom | boolean | true |\n| scaleStep | Each step's zoom multiplier is 1 + scaleStep | number | 0.5 |\n| onOpenChange | Callback when preview open state changes, includes current preview index | (open: boolean, info: { current: number }) => void | - |\n| onChange | Callback when changing preview image | (current: number, prevCurrent: number) => void | - |\n| onTransform | Callback for preview transform changes | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - |\n\n## Interface\n\n### TransformType\n\n", "```typescript\n{\n  x: number;\n  y: number;\n  rotate: number;\n  scale: number;\n  flipX: boolean;\n  flipY: boolean;\n}\n```", "\n\n### TransformAction\n\n", "```typescript\ntype TransformAction =\n  | 'flipY'\n  | 'flipX'\n  | 'rotateLeft'\n  | 'rotateRight'\n  | 'zoomIn'\n  | 'zoomOut'\n  | 'close'\n  | 'prev'\n  | 'next'\n  | 'wheel'\n  | 'doubleClick'\n  | 'move'\n  | 'dragRebound'\n  | 'reset';\n```", "\n\n### ToolbarRenderInfoType\n\n", "```typescript\n{\n  icons: {\n    flipYIcon: React.ReactNode;\n    flipXIcon: React.ReactNode;\n    rotateLeftIcon: React.ReactNode;\n    rotateRightIcon: React.ReactNode;\n    zoomOutIcon: React.ReactNode;\n    zoomInIcon: React.ReactNode;\n  };\n  actions: {\n    onActive?: (index: number) => void;\n    onFlipY: () => void;\n    onFlipX: () => void;\n    onRotateLeft: () => void;\n    onRotateRight: () => void;\n    onZoomOut: () => void;\n    onZoomIn: () => void;\n    onReset: () => void;\n    onClose: () => void;\n  };\n  transform: TransformType,\n  current: number;\n  total: number;\n  image: ImgInfo\n}\n```", "\n\n### ImgInfo\n\n", "```typescript\n{\n  url: string;\n  alt: string;\n  width: string | number;\n  height: string | number;\n}\n```", "\n\n### CoverConfig\n\n", "```typescript\ntype CoverConfig = {\n  coverNode?: React.ReactNode; // The custom node of preview mask\n  placement?: 'top' | 'bottom' | 'center'; // Set the position of the preview mask display.\n};\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Image" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Image",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Ảnh có thể xem trước (preview)." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"width":200,"src":"mock-assets/photo-1.svg","alt":"Image"},
  argTypes: {"alt":{"description":"Image description","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"fallback":{"description":"Fallback URL when load fails","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"height":{"description":"Image height","table":{"type":{"summary":"string | number"}},"control":false},"placeholder":{"description":"Loading placeholder, supports ReactNode or config object","table":{"type":{"summary":"PlaceholderType"}},"control":false},"preview":{"description":"Preview configuration; set to false to disable","table":{"type":{"summary":"boolean | PreviewType"},"defaultValue":{"summary":"true"}},"control":false},"src":{"description":"Image URL","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"width":{"description":"Image width","table":{"type":{"summary":"string | number"}},"control":false},"onError":{"description":"Callback when loading error occurs","table":{"type":{"summary":"(event: Event) => void"}},"action":"onError"}},
  render: (args) => <Image {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Image, 'Image']]).get(el.type) ?? 'Component'),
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
      description: { story: "Nhấn vào ảnh để phóng to." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Progressive Loading */
export const ProgressiveLoading: Story = {
  name: "Progressive Loading",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Đặt placeholder qua prop `placeholder`. Khi `placeholder` là `{ progress: true }`, hiển thị animation tải kiểu mực màu nước; khi đặt là `{ progress: { percent: number } }`, hiển thị thanh tiến trình; bạn cũng có thể truyền một React node tuỳ chỉnh làm placeholder." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Fault tolerant */
export const FaultTolerant: Story = {
  name: "Fault tolerant",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị placeholder ảnh khi tải thất bại." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Multiple image preview */
export const MultipleImagePreview: Story = {
  name: "Multiple image preview",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Nhấn các nút chuyển trái và phải để xem trước nhiều ảnh." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Preview from one image */
export const PreviewFromOneImage: Story = {
  name: "Preview from one image",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Xem trước cả bộ sưu tập từ một ảnh." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom preview image */
export const CustomPreviewImage: Story = {
  name: "Custom preview image",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt ảnh xem trước khác với ảnh hiển thị." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Controlled Preview */
export const ControlledPreview: Story = {
  name: "Controlled Preview",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể điều khiển việc xem trước (controlled)." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom toolbar render */
export const CustomToolbarRender: Story = {
  name: "Custom toolbar render",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh thanh công cụ và thêm nút để tải ảnh gốc hoặc tải ảnh đã lật và xoay." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Custom preview render */
export const CustomPreviewRender: Story = {
  name: "Custom preview render",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh nội dung xem trước." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** preview mask */
export const PreviewMask: Story = {
  name: "preview mask",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Hiệu ứng mask." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Image bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** nested */
export const Nested: Story = {
  name: "nested",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Lồng trong modal" },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}
