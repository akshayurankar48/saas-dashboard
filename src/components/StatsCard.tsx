import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

interface StatsCardProps {
  title: string;
  value: string | number;
  growth?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  growth,
  prefix = '',
  suffix = '',
  delay = 0
}) => {
  const isPositive = growth ? growth > 0 : null;
  const growthText = growth ? `${growth > 0 ? '+' : ''}${growth}%` : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: 6,
          }
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ fontWeight: 500 }}
            >
              {title}
            </Typography>
            {growthText && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: delay + 0.2 }}
              >
                <Chip
                  icon={isPositive ? <TrendingUpIcon /> : <TrendingDownIcon />}
                  label={growthText}
                  size="small"
                  color={isPositive ? 'success' : 'error'}
                  variant="outlined"
                  sx={{ 
                    fontSize: '0.75rem',
                    height: 24,
                    '& .MuiChip-icon': {
                      fontSize: '0.875rem'
                    }
                  }}
                />
              </motion.div>
            )}
          </Box>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: delay + 0.1 }}
          >
            <Typography 
              variant="h4" 
              fontWeight={700}
              color="text.primary"
              sx={{ lineHeight: 1.2 }}
            >
              {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
            </Typography>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StatsCard;