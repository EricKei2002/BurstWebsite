// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Jest 27 の jsdom には TextEncoder がなく react-router v7 の読み込みに必要なため、Node の util から global に入れる
import { TextEncoder } from 'util';
global.TextEncoder = TextEncoder;
