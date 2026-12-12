// Docs page and examples: app. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/config"
import Demo1Source from "./demo/config.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component bao ngoài ứng dụng, phục vụ một số nhu cầu toàn cục." : "Application wrapper for some global usages."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Cung cấp style reset dựa trên phần tử `.fabi-app`.\n- Bạn có thể dùng các phương thức tĩnh của `message/notification/Modal` từ `useApp` mà không cần tự viết `contextHolder`.\n\n## Ví dụ" : "## When To Use\n\n- Provide reset styles based on `.fabi-app` element.\n- You could use static methods of `message/notification/Modal` from `useApp` without writing `contextHolder` manually.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="app-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Lấy instance của `message`, `notification`, `modal`." : "Get instance for `message`, `notification`, `modal`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="app-demo-config" title="Hooks config" of={HooksConfig} code={Demo1Source}>
        <DocMarkdown>{vi ? "Cấu hình cho `message`, `notification`." : "Config for `message`, `notification`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## Cách dùng\n\n### Cách dùng cơ bản\n\nApp cung cấp việc gọi phương thức xuôi và ngược qua `Context`. Vì useApp phải được dùng trong một component con, chúng tôi khuyến nghị bọc App ở cấp cao nhất của ứng dụng.\n\n" : "## How to use\n\n### Basic usage\n\nApp provides upstream and downstream method calls through `Context`, because useApp needs to be used as a subcomponent, we recommend encapsulating App at the top level in the application.\n\n", "```tsx\nimport React from 'react';\nimport { App } from '@fabi/ui';\n\nconst MyPage: React.FC = () => {\n  const { message, notification, modal } = App.useApp();\n  message.success('Good!');\n  notification.info({ title: 'Good' });\n  modal.warning({ title: 'Good' });\n  // ....\n  // other message, notification, modal static function\n  return <div>Hello world</div>;\n};\n\nconst MyApp: React.FC = () => (\n  <App>\n    <MyPage />\n  </App>\n);\n\nexport default MyApp;\n```", vi ? "\n\nLưu ý: App.useApp phải được dùng bên trong App.\n\n### Thứ tự với ConfigProvider\n\nComponent App chỉ dùng được token trong `ConfigProvider`. Nếu bạn cần dùng Token, ConfigProvider và App phải xuất hiện thành một cặp.\n\n" : "\n\nNote: App.useApp must be available under App.\n\n### Sequence with ConfigProvider\n\nThe App component can only use the token in the `ConfigProvider`, if you need to use the Token, the ConfigProvider and the App component must appear in pairs.\n\n", "```tsx\n<ConfigProvider theme={{ ... }}>\n  <App>\n    ...\n  </App>\n</ConfigProvider>\n```", vi ? "\n\n### Trường hợp lồng nhau (nếu không cần thiết, hạn chế lồng)\n\n" : "\n\n### Embedded usage scenarios (if not necessary, try not to do nesting)\n\n", "```tsx\n<App>\n  <Space>\n    ...\n    <App>...</App>\n  </Space>\n</App>\n```", vi ? "\n\n### Trường hợp toàn cục (redux)\n\n" : "\n\n### Global scene (redux scene)\n\n", "```tsx\n// Entry component\nimport { App } from '@fabi/ui';\nimport type { MessageInstance } from '@fabi/ui/es/message/interface';\nimport type { ModalStaticFunctions } from '@fabi/ui/es/modal/confirm';\nimport type { NotificationInstance } from '@fabi/ui/es/notification/interface';\n\nlet message: MessageInstance;\nlet notification: NotificationInstance;\nlet modal: Omit<ModalStaticFunctions, 'warn'>;\n\nexport default () => {\n  const staticFunction = App.useApp();\n  message = staticFunction.message;\n  modal = staticFunction.modal;\n  notification = staticFunction.notification;\n  return null;\n};\n\nexport { message, modal, notification };\n```", "\n\n", "```tsx\n// sub page\nimport React from 'react';\nimport { Button, Space } from '@fabi/ui';\n\nimport { message } from './store';\n\nexport default () => {\n  const showMessage = () => {\n    message.success('Success!');\n  };\n\n  return (\n    <Space>\n      <Button type=\"primary\" onClick={showMessage}>\n        Open message\n      </Button>\n    </Space>\n  );\n};\n```", vi ? "\n\n## API\n\n### App\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| component | Cấu hình phần tử render, nếu là `false` thì sẽ không tạo DOM node | ComponentType \\| false | div | × |\n| message | Cấu hình chung cho Message | MessageConfig | - | × |\n| notification | Cấu hình chung cho Notification | NotificationConfig | - | × |\n\n## Design Token" : "\n\n## API\n\n### App\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| component | Config render element, if `false` will not create DOM node | ComponentType \\| false | div | × |\n| message | Global config for Message | MessageConfig | - | × |\n| notification | Global config for Notification | NotificationConfig | - | × |\n\n## Design Token"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="App" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### CSS Var không hoạt động bên trong `<App component={false}>`\n\nThư viện mặc định dùng CSS variable. App cần một phần tử HTML hợp lệ để giữ tên class của CSS variable. Khi `component` là `false`, App chỉ cung cấp context mà không render DOM node gốc, nên không áp dụng class gốc của App và style mặc định. Các thuộc tính `className`, `rootClassName` và `style` không thể áp dụng ở chế độ này và sẽ gây ra cảnh báo khi phát triển. Hãy giữ `div` mặc định hoặc chỉ định một phần tử hợp lệ khác khi cần các style này." : "## FAQ\n\n### CSS Var doesn't work inside `<App component={false}>`\n\nThe library uses CSS variables by default. App needs a valid HTML element to hold its CSS variable class name. When `component` is `false`, App only provides context without rendering a root DOM node, so no App root class name or default styles are applied. The `className`, `rootClassName`, and `style` properties cannot be applied in this mode and trigger a development warning. Keep the default `div` or specify another valid element when these styles are required."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Other/App",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component bao ngoài ứng dụng, phục vụ một số nhu cầu toàn cục." } },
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
      description: { story: "Lấy instance của `message`, `notification`, `modal`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Hooks config */
export const HooksConfig: Story = {
  name: "Hooks config",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình cho `message`, `notification`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}
