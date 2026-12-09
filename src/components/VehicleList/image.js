import React from "react";

/**
 * CardImage component
 *
 * Handles responsive images.
 *
 * @param <Array<{ name: String, url: String }>>
 *
 * @returns <React.Element>
 */
export const CardImage = ({ media }) => {
    const [{ url: medium }, { url: small }] = media;

    return (
        <picture>
            <source media="(width >= 1024px)" srcSet={medium} />
            <img className="item__image" src={small} width="300" height="300" />
        </picture>
    );
};
