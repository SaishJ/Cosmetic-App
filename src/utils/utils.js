import RNFetchBlob from 'rn-fetch-blob';
import Share from 'react-native-share';

export const generateKeyValueOfSameName = array => {
  if (!array) return [];
  return array.map(_obj => ({
    label: _obj.NAME,
    value: _obj.NAME,
  }));
};

export async function checkImage(url) {
  console.log(url, url?.length);
  if (!url?.length || url?.length < 10) return false;
  try {
    const response = await fetch(url);
    if (response.ok) {
      console.log('image exists');
      return true;
    } else {
      console.log("Image doesn't exist");
      return false;
    }
  } catch (error) {
    console.error('Error checking image:', error);
    return false;
  }
}

export const generateRatingSummary = object => {
  const rating2 = parseInt(object.RATING2);
  const rating3 = parseInt(object.RATING3);
  const rating4 = parseInt(object.RATING4);
  const rating1 = parseInt(object.RATING1);
  const rating5 = parseInt(object.RATING5);

  // Calculate total stars
  const totalRatings = rating1 + rating2 + rating3 + rating4 + rating5;

  // Calculate weighted sum for average rating
  const weightedSum =
    1 * rating1 + 2 * rating2 + 3 * rating3 + 4 * rating4 + 5 * rating5;

  const averageRating = weightedSum / totalRatings;

  const percentage1 = (rating1 / totalRatings) * 100;
  const percentage2 = (rating2 / totalRatings) * 100;
  const percentage3 = (rating3 / totalRatings) * 100;
  const percentage4 = (rating4 / totalRatings) * 100;
  const percentage5 = (rating5 / totalRatings) * 100;

  const calculatedRaings = {
    allRatings: [
      {id: 5, rating: 5, numOfRatings: rating5, percentage: percentage5},
      {id: 4, rating: 4, numOfRatings: rating4, percentage: percentage4},
      {id: 3, rating: 3, numOfRatings: rating3, percentage: percentage3},
      {id: 2, rating: 2, numOfRatings: rating2, percentage: percentage2},
      {id: 1, rating: 1, numOfRatings: rating1, percentage: percentage1},
    ],
    totalRatings,
    averageRating,
  };

  return {...calculatedRaings};
};

export function shuffleArray(array) {
  for (let i = array?.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export const shareToApp = async (fileUrl, type, otherOptions = {}) => {
  let filePath = null;
  const configOptions = {fileCache: true};
  RNFetchBlob.config(configOptions)
    .fetch('GET', fileUrl)
    .then(resp => {
      filePath = resp.path();
      return resp.readFile('base64');
    })
    .then(async base64Data => {
      base64Data = `data:${type};base64,` + base64Data;
      await Share.open({url: base64Data, ...otherOptions});
    })
    .catch(error => console.log(error));
};
