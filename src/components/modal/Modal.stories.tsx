// Docs page and examples: modal. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/async"
import Demo1Source from "./demo/async.tsx?raw"
import Demo2 from "./demo/footer"
import Demo2Source from "./demo/footer.tsx?raw"
import Demo3 from "./demo/mask"
import Demo3Source from "./demo/mask.tsx?raw"
import Demo4 from "./demo/loading"
import Demo4Source from "./demo/loading.tsx?raw"
import Demo5 from "./demo/footer-render"
import Demo5Source from "./demo/footer-render.tsx?raw"
import Demo6 from "./demo/hooks"
import Demo6Source from "./demo/hooks.tsx?raw"
import Demo7 from "./demo/locale"
import Demo7Source from "./demo/locale.tsx?raw"
import Demo8 from "./demo/manual"
import Demo8Source from "./demo/manual.tsx?raw"
import Demo9 from "./demo/position"
import Demo9Source from "./demo/position.tsx?raw"
import Demo10 from "./demo/button-props"
import Demo10Source from "./demo/button-props.tsx?raw"
import Demo11 from "./demo/modal-render"
import Demo11Source from "./demo/modal-render.tsx?raw"
import Demo12 from "./demo/width"
import Demo12Source from "./demo/width.tsx?raw"
import Demo13 from "./demo/static-info"
import Demo13Source from "./demo/static-info.tsx?raw"
import Demo14 from "./demo/confirm"
import Demo14Source from "./demo/confirm.tsx?raw"
import Demo15 from "./demo/confirm-router"
import Demo15Source from "./demo/confirm-router.tsx?raw"
import Demo16 from "./demo/style-class"
import Demo16Source from "./demo/style-class.tsx?raw"
import Demo17 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị hộp thoại modal, gồm tiêu đề, vùng nội dung và các nút hành động." : "Display a modal dialog box, providing a title, content area, and action buttons."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi cần người dùng tương tác với ứng dụng nhưng không muốn chuyển sang trang mới làm gián đoạn quy trình làm việc, bạn có thể dùng `Modal` để tạo một lớp nổi mới phía trên trang hiện tại nhằm thu thập phản hồi hoặc hiển thị thông tin.\n\nNgoài ra, nếu cần hiển thị hộp thoại xác nhận đơn giản, bạn có thể dùng hooks `App.useApp`.\n\n## Ví dụ" : "## When To Use\n\nWhen requiring users to interact with the application, but without jumping to a new page and interrupting the user's workflow, you can use `Modal` to create a new floating layer over the current page to get user feedback or display information.\n\nAdditionally, if you need to show a simple confirmation dialog, you can use `App.useApp` hooks.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="modal-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Modal cơ bản." : "Basic modal."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-async" title="Asynchronously close" of={AsynchronouslyClose} code={Demo1Source}>
        <DocMarkdown>{vi ? "Đóng modal bất đồng bộ khi nhấn nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi form." : "Asynchronously close a modal dialog when the OK button is pressed. For example, you can use this pattern when you submit a form."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-footer" title="Customized Footer" of={CustomizedFooter} code={Demo2Source}>
        <DocMarkdown>{vi ? "Ví dụ phức tạp hơn với thanh nút footer tuỳ chỉnh. Hộp thoại sẽ chuyển sang trạng thái đang tải sau khi nhấn nút gửi, và khi tải xong, hộp thoại modal sẽ đóng lại.\n\nBạn có thể đặt `footer` là `null` nếu không cần các nút footer mặc định." : "A more complex example which define a customized footer button bar. The dialog will change to loading state after clicking the submit button, and when the loading is done, the modal dialog will be closed.\n\nYou could set `footer` to `null` if you don't need default footer buttons."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-mask" title="mask" of={Mask} code={Demo3Source}>
        <DocMarkdown>{vi ? "Hiệu ứng mask." : "mask effect."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-loading" title="Loading" of={Loading} code={Demo4Source}>
        <DocMarkdown>{vi ? "Đặt trạng thái đang tải cho Modal." : "Set the loading status of Modal."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-footer-render" title="Customized Footer render function" of={CustomizedFooterRenderFunction} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh hàm render footer để mở rộng thêm trên nền bản gốc." : "Customize the footer rendering function to support extensions on top of the original."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-hooks" title="Use hooks to get context" of={UseHooksToGetContext} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng `Modal.useModal` để lấy `contextHolder`, giải quyết vấn đề không truy cập được context. Chỉ phương thức hooks mới hỗ trợ thao tác Promise `await`." : "Use `Modal.useModal` to get `contextHolder` with context accessible issue. Only hooks method support Promise `await` operation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-locale" title="Internationalization" of={Internationalization} code={Demo7Source}>
        <DocMarkdown>{vi ? "Để tuỳ chỉnh chữ trên các nút, bạn cần đặt các prop `okText` và `cancelText`." : "To customize the text of the buttons, you need to set `okText` and `cancelText` props."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-manual" title="Manual to update destroy" of={ManualToUpdateDestroy} code={Demo8Source}>
        <DocMarkdown>{vi ? "Cập nhật và huỷ modal thủ công thông qua instance." : "Manually updating and destroying a modal through instance."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-position" title="To customize the position of modal" of={ToCustomizeThePositionOfModal} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng `centered`,`style.top` hoặc các style khác để đặt vị trí của hộp thoại modal." : "You can use `centered`,`style.top` or other styles to set position of modal dialog."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-button-props" title="Customize footer buttons props" of={CustomizeFooterButtonsProps} code={Demo10Source}>
        <DocMarkdown>{vi ? "Truyền `okButtonProps` và `cancelButtonProps` để tuỳ chỉnh prop của nút OK và nút huỷ." : "Passing `okButtonProps` and `cancelButtonProps` will customize the OK button and cancel button props."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-modal-render" title="Custom modal content render" of={CustomModalContentRender} code={Demo11Source}>
        <DocMarkdown>{vi ? "Render nội dung modal tuỳ chỉnh. Dùng `react-draggable` để triển khai khả năng kéo thả." : "Custom modal content render. use `react-draggable` implements draggable."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>react-draggable</code></p>
      </DemoBox>
      <DemoBox id="modal-demo-width" title="To customize the width of modal" of={ToCustomizeTheWidthOfModal} code={Demo12Source}>
        <DocMarkdown>{vi ? "Dùng `width` để đặt độ rộng của hộp thoại modal." : "Use `width` to set the width of the modal dialog."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-static-info" title="Static Method" of={StaticMethod} code={Demo13Source}>
        <DocMarkdown>{vi ? "Phương thức tĩnh không thể dùng Context do `ConfigProvider` cung cấp. Khi bật `layer`, chúng cũng có thể gây lỗi style. Hãy ưu tiên dùng phiên bản hooks hoặc instance do `App` cung cấp." : "Static methods cannot consume Context provided by `ConfigProvider`. When enable `layer`, they may also cause style errors. Please use hooks version or `App` provided instance first."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-confirm" title="Static confirmation" of={StaticConfirmation} code={Demo14Source}>
        <DocMarkdown>{vi ? "Dùng `confirm()` để hiển thị hộp thoại modal xác nhận. Cho hàm onCancel/onOk trả về một promise để trì hoãn việc đóng hộp thoại." : "Use `confirm()` to show a confirmation modal dialog. Let onCancel/onOk function return a promise object to delay closing the dialog."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-confirm-router" title="destroy confirmation modal dialog" of={DestroyConfirmationModalDialog} code={Demo15Source}>
        <DocMarkdown>{vi ? "`Modal.destroyAll()` sẽ huỷ tất cả các hộp thoại modal xác nhận. Thông thường, bạn có thể dùng nó trong sự kiện đổi router để tự động huỷ hộp thoại xác nhận." : "`Modal.destroyAll()` will destroy all confirmation modal dialogs. Usually, you can use it in router change event to destroy confirm modal dialog automatically."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="modal-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo16Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Modal bằng cách truyền object hoặc hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Modal by passing objects or functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| afterClose | Hàm được gọi khi modal đã đóng hoàn toàn | function | - | × |\n| cancelButtonProps | Prop của nút huỷ | ButtonProps | - | ✓ |\n| cancelText | Chữ của nút Cancel | ReactNode | `Cancel` | × |\n| centered | Modal canh giữa | boolean | false | ✓ |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Modal. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | Có hiển thị nút đóng (x) ở góc trên bên phải hay không | boolean \\| [ClosableType](#closabletype) | true | ✓ |\n| closeIcon | Icon đóng tuỳ chỉnh. Nút đóng sẽ bị ẩn khi đặt là `null` hoặc `false` | ReactNode | &lt;CloseOutlined /> | ✓ |\n| confirmLoading | Có áp dụng hiệu ứng đang tải cho nút OK hay không | boolean | false | × |\n| destroyOnHidden | Có unmount các component con khi onClose hay không | boolean | false | × |\n| footer | Nội dung footer, đặt `footer={null}` khi không cần các nút mặc định | ReactNode \\| (originNode: ReactNode, extra: { OkBtn: React.FC, CancelBtn: React.FC }) => ReactNode | (Nút OK và Cancel) | × |\n| forceRender | Bắt buộc render Modal | boolean | false | × |\n| focusable | Cấu hình quản lý focus trong Modal | `{ trap?: boolean, focusTriggerAfterClose?: boolean }` | - | ✓ |\n| getContainer | Node để gắn Modal nhưng vẫn hiển thị toàn màn hình | HTMLElement \\| () => HTMLElement \\| Selectors \\| false | document.body | × |\n| keyboard | Có hỗ trợ nhấn esc để đóng hay không | boolean | true | × |\n| mask | Hiệu ứng mask | boolean \\| `{enabled?: boolean, blur?: boolean, closable?: boolean}` | true | ✓ |\n| modalRender | Render nội dung modal tuỳ chỉnh | (node: ReactNode) => ReactNode | - | × |\n| okButtonProps | Prop của nút OK | ButtonProps | - | ✓ |\n| okText | Chữ của nút OK | ReactNode | `OK` | × |\n| okType | `type` của nút OK | string | `primary` | × |\n| style | Style của lớp nổi, thường dùng ít nhất để điều chỉnh vị trí | CSSProperties | - | ✓ |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Modal. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| loading | Hiển thị skeleton | boolean |  | × |\n| scrollLock | Có khoá cuộn body khi modal mở hay không | boolean | true | × |\n| title | Tiêu đề của hộp thoại modal | ReactNode | - | × |\n| open | Hộp thoại modal có hiển thị hay không | boolean | false | × |\n| width | Độ rộng của hộp thoại modal | string \\| number \\| Breakpoint | 520 | × |\n| wrapClassName | Tên class của container chứa hộp thoại modal | string | - | × |\n| zIndex | `z-index` của Modal | number | 1000 | × |\n| onCancel | Hàm được gọi khi người dùng nhấp vào mask, nút đóng ở góc trên bên phải hoặc nút Cancel | function(e) | - | × |\n| onOk | Hàm được gọi khi người dùng nhấp vào nút OK | function(e) | - | × |\n| afterOpenChange | Hàm callback khi animation kết thúc lúc Modal được mở và đóng | (open: boolean) => void | - | × |\n\n#### Lưu ý\n\n- Mặc định, state của Modal được giữ trong suốt vòng đời của component; nếu muốn mở với state hoàn toàn mới mỗi lần, hãy đặt `destroyOnHidden`.\n- Có trường hợp dùng `<Modal />` cùng Form sẽ không xoá giá trị các field khi đóng Modal dù đã đặt `destroyOnHidden`. Khi đó bạn cần dùng `<Form preserve={false} />`.\n- Chế độ RTL của `Modal.method()` chỉ hỗ trợ hooks.\n\n### Modal.method()\n\nCó năm cách hiển thị thông tin tuỳ theo tính chất của nội dung:\n\n- `Modal.info`\n- `Modal.success`\n- `Modal.error`\n- `Modal.warning`\n- `Modal.confirm`\n\nCác mục trên đều là hàm, nhận một object cấu hình làm tham số. Các thuộc tính của object như sau:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| afterClose | Hàm được gọi khi modal đã đóng hoàn toàn | function | - |\n| cancelButtonProps | Prop của nút huỷ | ButtonProps | - |\n| cancelText | Chữ của nút Cancel với Modal.confirm | string | `Cancel` |\n| centered | Modal canh giữa | boolean | false |\n| className | className của container | string | - |\n| closable | Có hiển thị nút đóng (x) ở góc trên bên phải của hộp thoại xác nhận hay không | boolean \\| [ClosableType](#closabletype) | false |\n| closeIcon | Icon đóng tuỳ chỉnh | ReactNode | undefined |\n| content | Nội dung | ReactNode | - |\n| focusable.autoFocusButton | Chỉ định nút được tự động focus | null \\| `ok` \\| `cancel` | `ok` |\n| footer | Nội dung footer, đặt `footer: null` khi không cần các nút mặc định | ReactNode \\| (originNode: ReactNode, extra: { OkBtn: React.FC, CancelBtn: React.FC }) => ReactNode | - |\n| getContainer | Trả về node để gắn Modal | HTMLElement \\| () => HTMLElement \\| Selectors \\| false | document.body |\n| icon | Icon tuỳ chỉnh | ReactNode | &lt;ExclamationCircleFilled /> |\n| keyboard | Có hỗ trợ nhấn esc để đóng hay không | boolean | true |\n| mask | Hiệu ứng mask | boolean \\| `{enabled?: boolean, blur?: boolean, closable?: boolean}` | true |\n| scrollLock | Có khoá cuộn body khi modal mở hay không | boolean | true |\n| okButtonProps | Prop của nút OK | ButtonProps | - |\n| okText | Chữ của nút OK | string | `OK` |\n| okType | `type` của nút OK | string | `primary` |\n| style | Style của lớp nổi, thường dùng ít nhất để điều chỉnh vị trí | CSSProperties | - |\n| title | Tiêu đề | ReactNode | - |\n| width | Độ rộng của hộp thoại modal | string \\| number | 416 |\n| wrapClassName | Tên class của container chứa hộp thoại modal | string | - |\n| zIndex | `z-index` của Modal | number | 1000 |\n| onCancel | Hàm callback khi nhấp Cancel, tham số là hàm đóng; nếu trả về promise thì resolve nghĩa là đóng bình thường, reject nghĩa là không đóng | function(close) | - |\n| onOk | Hàm callback khi nhấp OK, tham số là hàm đóng; nếu trả về promise thì resolve nghĩa là đóng bình thường, reject nghĩa là không đóng | function(close) | - |\n\nTất cả `Modal.method` đều trả về một tham chiếu, từ đó ta có thể cập nhật và đóng hộp thoại modal thông qua tham chiếu này.\n\n### ClosableType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| afterClose | Hàm được gọi khi modal đã đóng hoàn toàn | function | - |\n| closeIcon | Icon đóng tuỳ chỉnh | ReactNode | undefined |\n| disabled | Có vô hiệu hoá icon đóng hay không | boolean | false |\n| onClose | Kích hoạt khi modal đóng | Function | undefined |\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| afterClose | Specify a function that will be called when modal is closed completely | function | - | × |\n| cancelButtonProps | The cancel button props | ButtonProps | - | ✓ |\n| cancelText | Text of the Cancel button | ReactNode | `Cancel` | × |\n| centered | Centered Modal | boolean | false | ✓ |\n| classNames | Customize class for each semantic structure inside the Modal component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | Whether a close (x) button is visible on top right or not | boolean \\| [ClosableType](#closabletype) | true | ✓ |\n| closeIcon | Custom close icon. Close button will be hidden when setting to `null` or `false` | ReactNode | &lt;CloseOutlined /> | ✓ |\n| confirmLoading | Whether to apply loading visual effect for OK button or not | boolean | false | × |\n| destroyOnHidden | Whether to unmount child components on onClose | boolean | false | × |\n| footer | Footer content, set as `footer={null}` when you don't need default buttons | ReactNode \\| (originNode: ReactNode, extra: { OkBtn: React.FC, CancelBtn: React.FC }) => ReactNode | (OK and Cancel buttons) | × |\n| forceRender | Force render Modal | boolean | false | × |\n| focusable | Configuration for focus management in the Modal | `{ trap?: boolean, focusTriggerAfterClose?: boolean }` | - | ✓ |\n| getContainer | The mounted node for Modal but still display at fullscreen | HTMLElement \\| () => HTMLElement \\| Selectors \\| false | document.body | × |\n| keyboard | Whether support press esc to close | boolean | true | × |\n| mask | Mask effect | boolean \\| `{enabled?: boolean, blur?: boolean, closable?: boolean}` | true | ✓ |\n| modalRender | Custom modal content render | (node: ReactNode) => ReactNode | - | × |\n| okButtonProps | The ok button props | ButtonProps | - | ✓ |\n| okText | Text of the OK button | ReactNode | `OK` | × |\n| okType | Button `type` of the OK button | string | `primary` | × |\n| style | Style of floating layer, typically used at least for adjusting the position | CSSProperties | - | ✓ |\n| styles | Customize inline style for each semantic structure inside the Modal component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| loading | Show the skeleton | boolean |  | × |\n| scrollLock | Whether to lock body scroll when modal opens | boolean | true | × |\n| title | The modal dialog's title | ReactNode | - | × |\n| open | Whether the modal dialog is visible or not | boolean | false | × |\n| width | Width of the modal dialog | string \\| number \\| Breakpoint | 520 | × |\n| wrapClassName | The class name of the container of the modal dialog | string | - | × |\n| zIndex | The `z-index` of the Modal | number | 1000 | × |\n| onCancel | Specify a function that will be called when a user clicks mask, close button on top right or Cancel button | function(e) | - | × |\n| onOk | Specify a function that will be called when a user clicks the OK button | function(e) | - | × |\n| afterOpenChange | Callback when the animation ends when Modal is turned on and off | (open: boolean) => void | - | × |\n\n#### Note\n\n- The state of Modal will be preserved at it's component lifecycle by default, if you wish to open it with a brand new state every time, set `destroyOnHidden` on it.\n- There is a situation that using `<Modal />` with Form, which won't clear fields value when closing Modal even you have set `destroyOnHidden`. You need `<Form preserve={false} />` in this case.\n- `Modal.method()` RTL mode only supports hooks.\n\n### Modal.method()\n\nThere are five ways to display the information based on the content's nature:\n\n- `Modal.info`\n- `Modal.success`\n- `Modal.error`\n- `Modal.warning`\n- `Modal.confirm`\n\nThe items listed above are all functions, expecting a settings object as parameter. The properties of the object are follows:\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| afterClose | Specify a function that will be called when modal is closed completely | function | - |\n| cancelButtonProps | The cancel button props | ButtonProps | - |\n| cancelText | Text of the Cancel button with Modal.confirm | string | `Cancel` |\n| centered | Centered Modal | boolean | false |\n| className | The className of container | string | - |\n| closable | Whether a close (x) button is visible on top right of the confirm dialog or not | boolean \\| [ClosableType](#closabletype) | false |\n| closeIcon | Custom close icon | ReactNode | undefined |\n| content | Content | ReactNode | - |\n| focusable.autoFocusButton | Specify which button to autofocus | null \\| `ok` \\| `cancel` | `ok` |\n| footer | Footer content, set as `footer: null` when you don't need default buttons | ReactNode \\| (originNode: ReactNode, extra: { OkBtn: React.FC, CancelBtn: React.FC }) => ReactNode | - |\n| getContainer | Return the mount node for Modal | HTMLElement \\| () => HTMLElement \\| Selectors \\| false | document.body |\n| icon | Custom icon | ReactNode | &lt;ExclamationCircleFilled /> |\n| keyboard | Whether support press esc to close | boolean | true |\n| mask | Mask effect | boolean \\| `{enabled?: boolean, blur?: boolean, closable?: boolean}` | true |\n| scrollLock | Whether to lock body scroll when modal opens | boolean | true |\n| okButtonProps | The ok button props | ButtonProps | - |\n| okText | Text of the OK button | string | `OK` |\n| okType | Button `type` of the OK button | string | `primary` |\n| style | Style of floating layer, typically used at least for adjusting the position | CSSProperties | - |\n| title | Title | ReactNode | - |\n| width | Width of the modal dialog | string \\| number | 416 |\n| wrapClassName | The class name of the container of the modal dialog | string | - |\n| zIndex | The `z-index` of the Modal | number | 1000 |\n| onCancel | Click to onCancel the callback, the parameter is the closing function, if it returns a promise, resolve means normal closing, reject means not closing | function(close) | - |\n| onOk | Click to onOk the callback, the parameter is the closing function, if it returns a promise, resolve means normal closing, reject means not closing | function(close) | - |\n\nAll the `Modal.method`s will return a reference, and then we can update and close the modal dialog by the reference.\n\n### ClosableType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| afterClose | Specify a function that will be called when modal is closed completely | function | - |\n| closeIcon | Custom close icon | ReactNode | undefined |\n| disabled | Whether disabled close icon | boolean | false |\n| onClose | Trigger when modal close | Function | undefined |\n\n", "```jsx\nconst modal = Modal.info();\n\nmodal.update({\n  title: 'Updated title',\n  content: 'Updated content',\n});\n\n// you can also pass a function to update modal\nmodal.update((prevConfig) => ({\n  ...prevConfig,\n  title: `${prevConfig.title} (New)`,\n}));\n\nmodal.destroy();\n```", vi ? "\n\n- `Modal.destroyAll`\n\n`Modal.destroyAll()` có thể huỷ tất cả các hộp thoại modal xác nhận (`Modal.confirm|success|info|error|warning`). Thông thường, bạn có thể dùng nó trong sự kiện đổi router để tự động huỷ hộp thoại xác nhận mà không cần dùng tham chiếu modal để đóng (làm vậy cho mọi hộp thoại modal thì quá phức tạp)\n\n" : "\n\n- `Modal.destroyAll`\n\n`Modal.destroyAll()` could destroy all confirmation modal dialogs(`Modal.confirm|success|info|error|warning`). Usually, you can use it in router change event to destroy confirm modal dialog automatically without use modal reference to close( it's too complex to use for all modal dialogs)\n\n", "```jsx\nimport { browserHistory } from 'react-router';\n\n// router change\nbrowserHistory.listen(() => {\n  Modal.destroyAll();\n});\n```", vi ? "\n\n### Modal.useModal()\n\nKhi cần dùng Context, bạn có thể dùng `contextHolder` do `Modal.useModal` tạo ra để chèn vào children. Modal được tạo bằng hooks sẽ nhận toàn bộ context nơi `contextHolder` nằm. `modal` được tạo có cùng hàm khởi tạo với `Modal.method`.\n\n" : "\n\n### Modal.useModal()\n\nWhen you need using Context, you can use `contextHolder` which created by `Modal.useModal` to insert into children. Modal created by hooks will get all the context where `contextHolder` are. Created `modal` has the same creating function with `Modal.method`.\n\n", "```jsx\nconst [modal, contextHolder] = Modal.useModal();\n\nReact.useEffect(() => {\n  modal.confirm({\n    // ...\n  });\n}, []);\n\nreturn <div>{contextHolder}</div>;\n```", vi ? "\n\nCác phương thức `modal.confirm` trả về:\n\n- `destroy`: Huỷ modal hiện tại\n- `update`: Cập nhật modal hiện tại\n- `then`: (Chỉ hooks) Gọi chuỗi Promise, hỗ trợ thao tác `await`\n\n" : "\n\n`modal.confirm` return method:\n\n- `destroy`: Destroy current modal\n- `update`: Update current modal\n- `then`: (Hooks only) Promise chain call, support `await` operation\n\n", "```tsx\n// Return `true` when click `onOk` and `false` when click `onCancel`\nconst confirmed = await modal.confirm({ ... });\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo17 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Modal" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao nội dung không cập nhật khi Modal đã đóng?\n\nModal dùng memo để tránh nội dung bị nhảy khi đóng. Ngoài ra, nếu dùng Form trong Modal, bạn có thể reset `initialValues` bằng cách gọi `resetFields` trong effect.\n\n### Tại sao tôi không truy cập được context, redux, `locale/prefixCls` của ConfigProvider trong Modal.xxx?\n\nthư viện sẽ tạo động một React instance bằng `ReactDOM.render` khi gọi các phương thức của Modal, với context khác với context nơi code gốc nằm.\n\nKhi cần thông tin context (như context của ConfigProvider), bạn có thể dùng `Modal.useModal` để lấy instance `modal` và node `contextHolder`, rồi đặt nó vào children của bạn:\n\n" : "## FAQ\n\n### Why content not update when Modal closed?\n\nModal will use memo to avoid content jumping when closed. Also, if you use Form in Modal, you can reset `initialValues` by calling `resetFields` in effect.\n\n### Why I can not access context, redux, ConfigProvider `locale/prefixCls` in Modal.xxx?\n\nThe library will dynamic create React instance by `ReactDOM.render` when call Modal methods. Whose context is different with origin code located context.\n\nWhen you need context info (like ConfigProvider context), you can use `Modal.useModal` to get `modal` instance and `contextHolder` node. And put it in your children:\n\n", "```tsx\nconst [modal, contextHolder] = Modal.useModal();\n\n// then call modal.confirm instead of Modal.confirm\n\nreturn (\n  <Context1.Provider value=\"FABi\">\n    {/* contextHolder is in Context1, which means modal will get context of Context1 */}\n    {contextHolder}\n    <Context2.Provider value=\"Design\">\n      {/* contextHolder is out of Context2, which means modal will not get context of Context2 */}\n    </Context2.Provider>\n  </Context1.Provider>\n);\n```", vi ? "\n\n**Lưu ý:** Bạn phải chèn `contextHolder` vào children khi dùng hooks. Bạn có thể dùng phương thức gốc nếu không cần liên kết context.\n\n> Có thể dùng App Package Component để đơn giản hoá vấn đề của `useModal` và các phương thức khác cần tự gắn contextHolder.\n\n### Làm sao đặt prefixCls cho các phương thức tĩnh?\n\nBạn có thể cấu hình bằng `ConfigProvider.config`" : "\n\n**Note:** You must insert `contextHolder` into your children with hooks. You can use origin method if you do not need context connection.\n\n> App Package Component can be used to simplify the problem of `useModal` and other methods that need to manually implant contextHolder.\n\n### How to set static methods prefixCls?\n\nYou can config with `ConfigProvider.config`"].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Modal",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị hộp thoại modal, gồm tiêu đề, vùng nội dung và các nút hành động." } },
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
      description: { story: "Modal cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Open and close the modal', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open Modal' }))
      const dialog = await screen.findByRole('dialog')
      await waitFor(() => expect(within(dialog).getByText('Basic Modal')).toBeVisible())
      await userEvent.click(within(dialog).getByRole('button', { name: 'OK' }))
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    })
  },
}

/** Asynchronously close */
export const AsynchronouslyClose: Story = {
  name: "Asynchronously close",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Đóng modal bất đồng bộ khi nhấn nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi form." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Customized Footer */
export const CustomizedFooter: Story = {
  name: "Customized Footer",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ phức tạp hơn với thanh nút footer tuỳ chỉnh. Hộp thoại sẽ chuyển sang trạng thái đang tải sau khi nhấn nút gửi, và khi tải xong, hộp thoại modal sẽ đóng lại.\n\nBạn có thể đặt `footer` là `null` nếu không cần các nút footer mặc định." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** mask */
export const Mask: Story = {
  name: "mask",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Hiệu ứng mask." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Loading */
export const Loading: Story = {
  name: "Loading",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Đặt trạng thái đang tải cho Modal." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Customized Footer render function */
export const CustomizedFooterRenderFunction: Story = {
  name: "Customized Footer render function",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh hàm render footer để mở rộng thêm trên nền bản gốc." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Use hooks to get context */
export const UseHooksToGetContext: Story = {
  name: "Use hooks to get context",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng `Modal.useModal` để lấy `contextHolder`, giải quyết vấn đề không truy cập được context. Chỉ phương thức hooks mới hỗ trợ thao tác Promise `await`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Internationalization */
export const Internationalization: Story = {
  name: "Internationalization",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Để tuỳ chỉnh chữ trên các nút, bạn cần đặt các prop `okText` và `cancelText`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Manual to update destroy */
export const ManualToUpdateDestroy: Story = {
  name: "Manual to update destroy",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Cập nhật và huỷ modal thủ công thông qua instance." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** To customize the position of modal */
export const ToCustomizeThePositionOfModal: Story = {
  name: "To customize the position of modal",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng `centered`,`style.top` hoặc các style khác để đặt vị trí của hộp thoại modal." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Customize footer buttons props */
export const CustomizeFooterButtonsProps: Story = {
  name: "Customize footer buttons props",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Truyền `okButtonProps` và `cancelButtonProps` để tuỳ chỉnh prop của nút OK và nút huỷ." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom modal content render */
export const CustomModalContentRender: Story = {
  name: "Custom modal content render",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Render nội dung modal tuỳ chỉnh. Dùng `react-draggable` để triển khai khả năng kéo thả." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** To customize the width of modal */
export const ToCustomizeTheWidthOfModal: Story = {
  name: "To customize the width of modal",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Dùng `width` để đặt độ rộng của hộp thoại modal." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Static Method */
export const StaticMethod: Story = {
  name: "Static Method",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Phương thức tĩnh không thể dùng Context do `ConfigProvider` cung cấp. Khi bật `layer`, chúng cũng có thể gây lỗi style. Hãy ưu tiên dùng phiên bản hooks hoặc instance do `App` cung cấp." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Static confirmation */
export const StaticConfirmation: Story = {
  name: "Static confirmation",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Dùng `confirm()` để hiển thị hộp thoại modal xác nhận. Cho hàm onCancel/onOk trả về một promise để trì hoãn việc đóng hộp thoại." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** destroy confirmation modal dialog */
export const DestroyConfirmationModalDialog: Story = {
  name: "destroy confirmation modal dialog",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "`Modal.destroyAll()` sẽ huỷ tất cả các hộp thoại modal xác nhận. Thông thường, bạn có thể dùng nó trong sự kiện đổi router để tự động huỷ hộp thoại xác nhận." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Modal bằng cách truyền object hoặc hàm qua `classNames` và `styles`." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}
