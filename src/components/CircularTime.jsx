import React, {useEffect, useState} from 'react';
import {View, Text, Dimensions, StyleSheet} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {FONTS} from '../theme/theme';
import {useDispatch} from 'react-redux';
import {setShowDeal} from '../redux/authSlice';

const {width} = Dimensions.get('window');

const CircularTime = ({endDate}) => {
  const dispatch = useDispatch();

  const calculateTimeLeft = () => {
    const now = new Date();
    const [datePart, timePart] = endDate.split(' ');
    const formattedDate = datePart.split('/').reverse().join('-');
    const targetDate = new Date(`${formattedDate}T${timePart}`);
    const difference = targetDate - now;

    if (difference <= 0) {
      dispatch(setShowDeal(false));
    }
    if (difference <= 0) return {days: 0, hours: 0, minutes: 0, seconds: 0};

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  const calculateStrokeDasharray = (unit, max) => {
    const fullCircle = 251;
    return (timeLeft[unit] / max) * fullCircle;
  };

  return (
    <View style={styles.container}>
      {[
        {label: 'days', max: 30},
        {label: 'hours', max: 24},
        {label: 'minutes', max: 60},
        {label: 'seconds', max: 60},
      ].map(({label, max}) => (
        <View key={label} style={styles.timerContainer}>
          <Svg width={width * 0.2} height={width * 0.2} viewBox="0 0 80 80">
            <Circle
              cx="40"
              cy="40"
              r="38"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="2"
              fill="none"
            />
            <Circle
              cx="40"
              cy="40"
              r="38"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeDasharray="251"
              strokeDashoffset={251 - calculateStrokeDasharray(label, max)}
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
            />
          </Svg>
          <View style={styles.timeValueBox}>
            <Text style={styles.timeText}>
              {String(timeLeft[label]).padStart(2, '0')}
            </Text>
          </View>
          <Text style={styles.labelText}>{label}</Text>
        </View>
      ))}
    </View>
  );
};

export default CircularTime;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  timerContainer: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  timeValueBox: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: width * 0.15,
    height: width * 0.15,
    borderRadius: 50,
    backgroundColor: '#FC477D',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{translateX: -width * 0.075}, {translateY: -width * 0.1}],
  },
  timeText: {
    fontSize: 24,
    fontFamily: FONTS.robotoMedium,
    // fontWeight: 'bold',
    color: 'white',
  },
  labelText: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
    textTransform: 'capitalize',
  },
});
