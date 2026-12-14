let reviews = [
  { id: 'r1', text: 'Amazing book!', bookId: 'b1' },
  { id: 'r2', text: 'Decent read.', bookId: 'b2' },
];

exports.getAllReviews = (req, res) => {
    res.json(reviews)
}

exports.getReviewById = (req,res) => {
    review_id = req.params.id
    const filtered_review = reviews.find((review) => review.id === review_id)
    res.json(filtered_review)
}