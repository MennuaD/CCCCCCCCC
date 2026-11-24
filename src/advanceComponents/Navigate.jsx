import React from 'react';

export default function Navigate({fill = "black", $onClick, data}) {
    return (
            <svg
                height="100"
                width="100"
                xmlns="http://www.w3.org/2000/svg"
                onClick={() => $onClick(data)}
            >
                <circle r="20" cx="50" cy="50" fill={fill} />
            </svg>
    )
}