import { Paper, Stack, Typography, Chip } from '@mui/material';

function StatCard({ title, value, growth }) {
    return (
        <Paper sx={{ p: 3 }}>
            <Stack spacing={1}>
                <Typography variant="body2" color="text.secondary">
                    {title}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="h4" fontWeight="bold">
                        {value}
                    </Typography>
                    {growth && (
                        <Chip
                            label={`${growth}%`}
                            color="success"
                            size="small"
                            sx={{ fontWeight: 'bold' }}
                        />
                    )}
                </Stack>
            </Stack>
        </Paper>
    );
}
export default StatCard;