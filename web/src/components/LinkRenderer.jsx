import React from 'react';


const LinkRenderer = ({ value, children }) => {
    const { url, type } = value;
    console.log('Value LinkRenderer', value, type);
    // For external links, add target="_blank" and rel="noopener noreferrer"

    if (type === 'internal') {

        return (
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="internal-link"
            >
                {children}
            </a>
        );
    }


    if (type === 'external') {
        return (
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="external-link"
            >
                {children}
            </a>
        );
    }



    // For internal links, just use a regular anchor
    return (
        <span></span>
    );
};

export default LinkRenderer;