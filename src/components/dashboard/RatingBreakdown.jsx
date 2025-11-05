import { Paper, Stack, Typography, Rating, LinearProgress, Box } from '@mui/material';

const formatCount = (count) => {
    if (count >= 1000) return (count / 1000).toFixed(1) + 'k';
    return count;
};

const total = 5000;

function RatingBreakdown({ breakdown }) {
    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
                Rating Breakdown
            </Typography>
            <Stack spacing={2}>
                {breakdown.map((item) => (
                    <Stack key={item.stars} direction="row" spacing={2} alignItems="center">
                        <Rating value={item.stars} readOnly size="small" />
                        <Box sx={{ flexGrow: 1 }}>
                            <LinearProgress
                                variant="determinate"
                                value={(item.count / total) * 100}
                                color="primary"
                            />
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ minWidth: '40px' }}>
                            {formatCount(item.count)}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Paper>
    );
}
export default RatingBreakdown;