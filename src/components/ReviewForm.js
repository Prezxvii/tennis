// src/components/ReviewForm.js

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import StarRating from './StarRating';

const ReviewForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const handleRatingPress = (newRating) => {
    setRating(newRating);
  };

  const handleSubmit = () => {
    if (name.trim() && reviewText.trim() && rating > 0) {
      onSubmit({ name, rating, text: reviewText });
      // Reset form after submission
      setName('');
      setRating(0);
      setReviewText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Your Name"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Your Review"
        value={reviewText}
        onChangeText={setReviewText}
        mode="outlined"
        multiline
        numberOfLines={4}
        style={styles.input}
      />
      <Button mode="contained" onPress={handleSubmit} style={styles.button}>
        Submit Review
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  input: {
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
  },
});

export default ReviewForm;