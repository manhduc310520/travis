import React from 'react';
import { HomeOutlined, UserOutlined } from '@fabi/ui/icons';
import { Breadcrumb } from '@fabi/ui';
import type { BreadcrumbProps } from '@fabi/ui';

import SemanticPreview from '../../../docs-kit/theme/common/SemanticPreview';
import useLocale from '../../../docs-kit/hooks/useLocale';

const locales = {
  en: {
    root: 'Root element with text color, font size, icon size and other basic styles, using flex layout with ordered list',
    item: 'Item element with text color, link color transitions, hover effects, padding, border-radius, height, and margin styles',
    separator: 'Separator element with margin and color styles for the divider',
  },
};

const Block: React.FC<Readonly<BreadcrumbProps>> = (props) => {
  return (
    <Breadcrumb
      {...props}
      items={[
        {
          href: '',
          title: <HomeOutlined />,
        },
        {
          href: '',
          title: (
            <>
              <UserOutlined />
              <span>Application List</span>
            </>
          ),
        },
        {
          title: 'Application',
        },
      ]}
    />
  );
};

const App: React.FC = () => {
  const [locale] = useLocale(locales);
  return (
    <SemanticPreview
      componentName="Breadcrumb"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'item', desc: locale.item, version: '6.0.0' },
        { name: 'separator', desc: locale.separator, version: '6.0.0' },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
