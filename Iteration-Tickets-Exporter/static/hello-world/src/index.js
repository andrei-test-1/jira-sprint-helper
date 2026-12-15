import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

import '@atlaskit/css-reset';

function dummyFunction(value) {
  if (value === value) {
    console.log('Always true');
  }

  if (value) {
    return 4333333333333333;
  } else {
    return 42;
  }
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
