import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Appbar, Title, Paragraph, Subheading } from 'react-native-paper';
import ReviewForm from '../components/ReviewForm';
import ReviewCard from '../components/ReviewCard';
import { courts } from '../data/courts.js';

const CourtDetailScreen = ({ route, navigation }) => {
  const { courtId } = route.params;
  const [court, setCourt] = useState(null);

  useEffect(() => {
    const foundCourt = courts.find(c => c.id === courtId);
    setCourt(foundCourt);
  }, [courtId]);

  if (!court) {
    return <View><Title>Loading...</Title></View>;
  }

  const handleReviewSubmit = (newReview) => {
    // In a real app, you would send this to a backend
    // For this mock, we'll just add it to the state
    const updatedReviews = [...court.reviews, { ...newReview, id: Date.now().toString() }];
    setCourt({ ...court, reviews: updatedReviews });
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={court.name} />
      </Appbar.Header>
      <ScrollView>
        {/* The new Image component is added here */}
        <Image source={court.image} style={styles.image} />
        <View style={styles.content}>
          <Title>{court.name}</Title>
          <Subheading>{court.location}</Subheading>
          <Subheading style={styles.sectionTitle}>Reviews</Subheading>
          {court.reviews.length > 0 ? (
            court.reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <Paragraph>No reviews yet. Be the first!</Paragraph>
          )}
          <Subheading style={styles.sectionTitle}>Leave a Review</Subheading>
          <ReviewForm onSubmit={handleReviewSubmit} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontWeight: 'bold',
  },
});

export default CourtDetailScreen;