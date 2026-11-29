import React from 'react';

export default function Navigate({fill = "black", $onClick, data}) {
    return (
            <svg
                height="90"
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                onClick={() => $onClick(data)}
            >
                <circle r="20" cx="20" cy="50" fill={fill} />
            </svg>
    )
}