import React from 'react';
import { PortableText } from '@portabletext/react';
import LinkRenderer from './LinkRenderer';

// Configure the components for the PortableText renderer
const components = {
  marks: {
    link: LinkRenderer
  }
};



const PortableTextContent = ({ value }) => {
  return (
    <div className="portable-text-content">
      <PortableText
        value={value}
        components={components}
      />
    </div>
  );
};

export default PortableTextContent;