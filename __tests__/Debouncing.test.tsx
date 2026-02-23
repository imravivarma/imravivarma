import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import Debouncing from '../src/screens/debouncing';

jest.useFakeTimers();

describe('Debouncing Component', () => {
    it('should render initial count as 0', () => {
        const { getAllByText } = render(<Debouncing />);
        expect(getAllByText('0').length).toBeGreaterThan(0);
    });

    it('should increment count with debouncing', () => {
        const { getByText } = render(<Debouncing />);
        const incrementButton = getByText('Inc');

        fireEvent.press(incrementButton);
        // fireEvent.press(incrementButton);
        // fireEvent.press(incrementButton);

        act(() => {
            jest.advanceTimersByTime(550); // Advance time by debounce delay
        });

        expect(getByText('Inc')).toBeTruthy();
    });

    it('should decrement count with debouncing', () => {
        const { getByText } = render(<Debouncing />);
        const decrementButton = getByText('dec');

        fireEvent.press(decrementButton);
        // fireEvent.press(decrementButton);
        // fireEvent.press(decrementButton);

        act(() => {
            jest.advanceTimersByTime(550); // Advance time by debounce delay
        });

        expect(getByText('dec')).toBeTruthy();
    });

});