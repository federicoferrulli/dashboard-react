import { Box, Typography, Select, MenuItem, Grid, Stack } from '@mui/material';
import { useState } from 'react';
import { dashboardStats, mockReviews } from '../../data/mockData';
import StatCard from '../dashboard/StatCard';
import RatingBreakdown from '../dashboard/RatingBreakdown';
import ReviewCard from '../reviews/ReviewCard';

function MainContent() {
    const [dateRange, setDateRange] = useState('all-time'); // Stato locale per il filtro

    return (
        <Box
            component="main"
            sx={{
                flexGrow: 1,
                p: 4,
                backgroundColor: (theme) => theme.palette.background.default,
                height: '100vh',
                overflow: 'auto',
            }}
        >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
                <Typography variant="h4" fontWeight="bold">
                    Reviews
                </Typography>
                <Select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    size="small"
                >
                    <MenuItem value="all-time">March 2021 - February 2022</MenuItem>
                    <MenuItem value="30-days">Last 30 Days</MenuItem>
                </Select>
            </Stack>
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} md={3}>
                    <StatCard
                        title="Total Reviews"
                        value={dashboardStats.totalReviews.toLocaleString('en-US')}
                        growth={dashboardStats.growth}
                    />
                </Grid>
                <Grid item xs={12} md={3}>
                    <StatCard
                        title="Average Rating"
                        value={dashboardStats.averageRating.toFixed(1)}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <RatingBreakdown breakdown={dashboardStats.breakdown} />
                </Grid>
            </Grid>
            <Typography variant="h5" fontWeight="bold" mb={2}>
                All Reviews
            </Typography>
            <Stack spacing={3}>
                {mockReviews.map((review) => (
                    <ReviewCard key={review.id} reviewData={review} />
                ))}
            </Stack>

        </Box>
    );
}
export default MainContent;