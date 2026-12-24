import { Box, Typography } from '@mui/material';

const Placeholder = ({ title, subtitle }: TPlaceholderProps) => (
  <Box>
    <Typography variant="h4" gutterBottom>
      {title}
    </Typography>
    {subtitle && (
      <Typography variant="body1" color="text.secondary">
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default Placeholder;
