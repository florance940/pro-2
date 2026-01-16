import React, { useEffect, useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import './Toast.css';

const Toast = ({ message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="toast-notification">
            <FiCheckCircle className="toast-icon" />
            <span className="toast-message">{message}</span>
        </div>
    );
};

export default Toast;
