// src/components/ReviewCard.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Paragraph, Subheading } from 'react-native-paper';
import StarRating from './StarRating'; // Import the StarRating component

const ReviewCard = ({ review }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.reviewHeader}>
          <Subheading>{review.reviewer}</Subheading>
          <StarRating rating={review.rating} />
        </View>
        <Paragraph style={styles.reviewText}>{review.text}</Paragraph>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  reviewText: {
    color: '#555',
  },
});

export default ReviewCard;