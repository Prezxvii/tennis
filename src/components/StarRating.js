// src/components/StarRating.js
import React from 'react';
import { View, StyleSheet, Image } from 'react-native';

// Import only the filled star image
import starFilled from './star.png';

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    // Only render a star if i (current star position) is less than or equal to the rating
    if (i <= rating) {
      stars.push(
        <Image
          key={i}
          source={starFilled}
          style={styles.star}
        />
      );
    } else {
      // Optionally, render an empty space or nothing at all
      // For this example, we'll just not render anything for empty stars
      // If you want a placeholder space, you could render an empty View with width/height
    }
  }

  return <View style={styles.container}>{stars}</View>;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  star: {
    width: 20, // Set the size of your stars
    height: 20,
    marginRight: 2,
  },
});

export default StarRating;