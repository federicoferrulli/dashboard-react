import { Paper, Stack, Typography, Rating, Avatar, Button, IconButton, Box } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

function ReviewCard({ reviewData }) {
  const { user, totalSpent, totalReviews, rating, date, text } = reviewData;

  return (
    <Paper variant="outlined" sx={{ p: 3, borderColor: '#E5E7EB' }}>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar src={user.avatarUrl} alt={user.name} />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">{user.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              Total Spend: ${totalSpent}
            </Typography>
          </Box>
        </Stack>
        <Stack alignItems="flex-end">
          <Rating value={rating} readOnly size="small" />
          <Typography variant="body2" color="text.secondary">{date}</Typography>
        </Stack>
      </Stack>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {text}
      </Typography>

      <Stack direction="row" spacing={1} justifyContent="space-between">
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small">Public Comment</Button>
          <Button variant="contained" size="small">Direct Message</Button>
        </Stack>
        <IconButton size="small">
          <MoreHorizIcon />
        </IconButton>
      </Stack>
    </Paper>
  );
}
export default ReviewCard;