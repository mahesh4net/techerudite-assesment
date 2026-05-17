import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';

const MultiSelectDropdown = ({ 
  options = [], 
  selected = [], 
  onChange, 
  placeholder = 'Select categories',
  triggerClassName = 'bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm text-left shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0, direction: 'down' });
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);

  const DROPDOWN_MAX_HEIGHT = 240; // max-h-60 = 15rem = 240px

  // Calculate dropdown position relative to viewport
  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const direction = spaceBelow < DROPDOWN_MAX_HEIGHT && spaceAbove > spaceBelow ? 'up' : 'down';

    setPosition({
      top: direction === 'down' ? rect.bottom + 4 : rect.top - 4,
      left: rect.left,
      width: rect.width,
      direction
    });
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (
        triggerRef.current && !triggerRef.current.contains(event.target) &&
        dropdownRef.current && !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Recalculate position on scroll/resize while open
  useEffect(() => {
    if (!isOpen) return;
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, updatePosition]);

  const toggleOption = (id) => {
    const newSelected = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];
    onChange(newSelected);
  };

  const handleToggle = () => {
    if (!isOpen) updatePosition();
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div ref={triggerRef}>
        <button
          type="button"
          onClick={handleToggle}
          className={`w-full flex items-center justify-between ${triggerClassName}`}
        >
          <span className="text-gray-700 flex-1 truncate">
            {selected.length === 0 ? placeholder : `${selected.length} selected`}
          </span>
          {selected.length > 0 && (
            <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
              {selected.length}
            </span>
          )}
          <ChevronDown className={`ml-2 w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && createPortal(
        <div
          ref={dropdownRef}
          className="bg-white shadow-xl max-h-60 rounded-lg py-1 text-base ring-1 ring-black/10 overflow-auto sm:text-sm"
          style={{
            position: 'fixed',
            zIndex: 9999,
            left: position.left,
            width: position.width,
            ...(position.direction === 'down'
              ? { top: position.top }
              : { bottom: window.innerHeight - position.top }
            )
          }}
        >
          {options.map((option) => {
            const isSelected = selected.includes(option._id);
            return (
              <div
                key={option._id}
                onClick={() => toggleOption(option._id)}
                className="cursor-pointer select-none py-2 pl-3 pr-9 hover:bg-gray-100 flex items-center"
              >
                <div className={`w-4 h-4 border rounded mr-3 flex items-center justify-center ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={`block truncate ${isSelected ? 'font-medium' : 'font-normal'}`}>
                  {option.name}
                </span>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </>
  );
};

export default MultiSelectDropdown;
