// Docs page and examples: watermark. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/multi-line"
import Demo1Source from "./demo/multi-line.tsx?raw"
import Demo2 from "./demo/image"
import Demo2Source from "./demo/image.tsx?raw"
import Demo3 from "./demo/custom"
import Demo3Source from "./demo/custom.tsx?raw"
import Demo4 from "./demo/portal"
import Demo4Source from "./demo/portal.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Thêm văn bản hoặc hoạ tiết cụ thể lên trang." : "Add specific text or patterns to the page."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Dùng khi trang cần đóng watermark để xác định bản quyền.\n- Phù hợp để ngăn chặn việc đánh cắp thông tin.\n\n## Ví dụ" : "## When To Use\n\n- Use when the page needs to be watermarked to identify the copyright.\n- Suitable for preventing information theft.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="watermark-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất." : "The most basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="watermark-demo-multi-line" title="Multi-line watermark" of={MultiLineWatermark} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng `content` để đặt một mảng chuỗi và `WatermarkText` để chỉ định nội dung watermark nhiều dòng, với style chữ tuỳ chỉnh cho từng dòng." : "Use `content` to set an array of strings and `WatermarkText` to specify multi-line text watermark content with custom font styles per line."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="watermark-demo-image" title="Image watermark" of={ImageWatermark} code={Demo2Source}>
        <DocMarkdown>{vi ? "Chỉ định địa chỉ ảnh qua `image`. Để đảm bảo ảnh sắc nét và không bị kéo giãn, hãy đặt chiều rộng và chiều cao, đồng thời tải lên địa chỉ ảnh logo có kích thước ít nhất gấp đôi chiều rộng và chiều cao đó." : "Specify the image address via `image`. To ensure that the image is high definition and not stretched, set the width and height, and upload at least twice the width and height of the logo image address."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="watermark-demo-custom" title="Custom configuration" of={CustomConfiguration} code={Demo3Source}>
        <DocMarkdown>{vi ? "Xem trước hiệu ứng watermark bằng cách cấu hình các tham số tuỳ chỉnh." : "Preview the watermark effect by configuring custom parameters."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="watermark-demo-portal" title="Modal or Drawer" of={ModalOrDrawer} code={Demo4Source}>
        <DocMarkdown>{vi ? "Dùng trong Modal và Drawer." : "Use in Modal and Drawer."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Watermark\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| width | Chiều rộng của watermark, giá trị mặc định của `content` là chiều rộng của chính nó | number | 120 | × |\n| height | Chiều cao của watermark, giá trị mặc định của `content` là chiều cao của chính nó | number | 64 | × |\n| inherit | Truyền watermark xuống các component dạng pop-up như Modal, Drawer | boolean | true | × |\n| rotate | Góc xoay khi vẽ watermark, đơn vị `°` | number | -22 | × |\n| zIndex | z-index của phần tử watermark được thêm vào | number | 999 | × |\n| image | Nguồn ảnh, khuyến nghị xuất ảnh 2x hoặc 3x, có độ ưu tiên cao (hỗ trợ định dạng base64) | string | - | × |\n| content | Nội dung văn bản của watermark | string \\| [WatermarkText](#watermarktext) \\| (string \\| [WatermarkText](#watermarktext))[] | - | × |\n| font | Style chữ | [Font](#font) | [Font](#font) | × |\n| gap | Khoảng cách giữa các watermark | \\[number, number\\] | \\[100, 100\\] | × |\n| offset | Độ lệch của watermark so với góc trên bên trái của container. Mặc định là `gap/2` | \\[number, number\\] | \\[gap\\[0\\]/2, gap\\[1\\]/2\\] | × |\n| onRemove | Hàm callback khi watermark bị gỡ bỏ do thay đổi DOM (DOM mutation) | `() => void` | - | × |\n\n### WatermarkText\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| font | Style chữ tuỳ chỉnh cho từng dòng | [Font](#font) | - |\n| text | Văn bản của dòng | string | - |\n\n### Font\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| color | Màu chữ | [CanvasFillStrokeStyles.fillStyle](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/fillStyle) | rgba(0,0,0,.15) |\n| fontSize | Cỡ chữ | number | 16 |\n| fontWeight | Độ đậm chữ | `normal` \\| `lighter` \\| `bold` \\| `bolder` \\| number | normal |\n| fontFamily | Họ phông chữ | string | sans-serif |\n| fontStyle | Kiểu chữ | `none` \\| `normal` \\| `italic` \\| `oblique` | normal |\n| textAlign | Chỉ định hướng căn lề văn bản | [CanvasTextAlign](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/textAlign) | `center` |\n\n## Design Token" : "## API\n\n### Watermark\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| width | The width of the watermark, the default value of `content` is its own width | number | 120 | × |\n| height | The height of the watermark, the default value of `content` is its own height | number | 64 | × |\n| inherit | Pass the watermark to the pop-up component such as Modal, Drawer | boolean | true | × |\n| rotate | When the watermark is drawn, the rotation Angle, unit `°` | number | -22 | × |\n| zIndex | The z-index of the appended watermark element | number | 999 | × |\n| image | Image source, it is recommended to export 2x or 3x image, high priority (support base64 format) | string | - | × |\n| content | Watermark text content | string \\| [WatermarkText](#watermarktext) \\| (string \\| [WatermarkText](#watermarktext))[] | - | × |\n| font | Text style | [Font](#font) | [Font](#font) | × |\n| gap | The spacing between watermarks | \\[number, number\\] | \\[100, 100\\] | × |\n| offset | The offset of the watermark from the upper left corner of the container. The default is `gap/2` | \\[number, number\\] | \\[gap\\[0\\]/2, gap\\[1\\]/2\\] | × |\n| onRemove | Callback when the watermark is removed by DOM mutation | `() => void` | - | × |\n\n### WatermarkText\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| font | Custom line text style | [Font](#font) | - |\n| text | Line text | string | - |\n\n### Font\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| color | font color | [CanvasFillStrokeStyles.fillStyle](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/fillStyle) | rgba(0,0,0,.15) |\n| fontSize | font size | number | 16 |\n| fontWeight | font weight | `normal` \\| `lighter` \\| `bold` \\| `bolder` \\| number | normal |\n| fontFamily | font family | string | sans-serif |\n| fontStyle | font style | `none` \\| `normal` \\| `italic` \\| `oblique` | normal |\n| textAlign | specify the text alignment direction | [CanvasTextAlign](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/textAlign) | `center` |\n\n## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Watermark" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Xử lý watermark ảnh bị lỗi\n\nKhi dùng watermark ảnh mà ảnh tải bất thường, bạn có thể thêm `content` cùng lúc để watermark không bị mất tác dụng.\n\n" : "## FAQ\n\n### Handle abnormal image watermarks\n\nWhen using an image watermark and the image loads abnormally, you can add `content` at the same time to prevent the watermark from becoming invalid.\n\n", "```typescript jsx\n<Watermark\n  height={30}\n  width={130}\n  content=\"FABi CMS\"\n  image=\"mock-assets/illustration.svg\"\n>\n  <div style={{ height: 500 }} />\n</Watermark>\n```", vi ? "\n\n### Vì sao có style `overflow: hidden`?\n\nỞ các phiên bản trước, người dùng có thể ẩn watermark bằng cách đặt chiều cao container về 0 qua công cụ dành cho nhà phát triển. Để tránh tình huống này, chúng tôi thêm style `overflow: hidden` vào container. Khi chiều cao container thay đổi, nội dung cũng bị ẩn. Bạn có thể ghi đè style để thay đổi hành vi này:\n\n" : "\n\n### Why is the `overflow: hidden` style added?\n\nUser can hide the watermark by setting the container height to 0 through the developer tool in the previous version. To avoid this situation, we added the `overflow: hidden` style to the container. When the container height changes, the content is also hidden. You can override the style to modify this behavior:\n\n", "```tsx\n<Watermark style={{ overflow: 'visible' }} />\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Watermark",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Thêm văn bản hoặc hoạ tiết cụ thể lên trang." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Multi-line watermark */
export const MultiLineWatermark: Story = {
  name: "Multi-line watermark",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng `content` để đặt một mảng chuỗi và `WatermarkText` để chỉ định nội dung watermark nhiều dòng, với style chữ tuỳ chỉnh cho từng dòng." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Image watermark */
export const ImageWatermark: Story = {
  name: "Image watermark",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Chỉ định địa chỉ ảnh qua `image`. Để đảm bảo ảnh sắc nét và không bị kéo giãn, hãy đặt chiều rộng và chiều cao, đồng thời tải lên địa chỉ ảnh logo có kích thước ít nhất gấp đôi chiều rộng và chiều cao đó." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Custom configuration */
export const CustomConfiguration: Story = {
  name: "Custom configuration",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Xem trước hiệu ứng watermark bằng cách cấu hình các tham số tuỳ chỉnh." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Modal or Drawer */
export const ModalOrDrawer: Story = {
  name: "Modal or Drawer",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Dùng trong Modal và Drawer." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}
