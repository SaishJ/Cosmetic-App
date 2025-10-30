import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import Toast from 'react-native-toast-message';

const useErrorHandler = () => {
  const handleError = (error, message = 'Something went wrong') => {
    console.log(error, message);
    Toast.show({
      type: 'error',
      text1: error.message || message,
    });
  };

  return {handleError};
};

export default useErrorHandler;
