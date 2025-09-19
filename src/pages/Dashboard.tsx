import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
  alpha
} from '@mui/material';
import {
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';
import StatsCard from '../components/StatsCard';
import {
  dashboardStats,
  activities,
  contacts,
  revenueData,
  projectionData,
  locationRevenue,
  topSellingProducts,
  totalSalesData
} from '../utils/mockData';

const Dashboard: React.FC = () => {
  const theme = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" fontWeight={600} mb={3}>
          eCommerce
        </Typography>

        {/* Stats Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr 1fr' }, gap: 3, mb: 4 }}>
          <StatsCard
            title="Customers"
            value={dashboardStats.customers.count}
            growth={dashboardStats.customers.growth}
            delay={0}
          />
          <StatsCard
            title="Orders"
            value={dashboardStats.orders.count}
            growth={dashboardStats.orders.growth}
            delay={0.1}
          />
          <StatsCard
            title="Revenue"
            value={dashboardStats.revenue.amount}
            growth={dashboardStats.revenue.growth}
            prefix="$"
            delay={0.2}
          />
          <StatsCard
            title="Growth"
            value={dashboardStats.growthRate.percentage}
            growth={dashboardStats.growthRate.growth}
            suffix="%"
            delay={0.3}
          />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3 }}>
          {/* Projections vs Actuals Chart */}
          <Box>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={600} mb={3}>
                    Projections vs Actuals
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={projectionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.text.secondary, 0.1)} />
                        <XAxis 
                          dataKey="month" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
                          tickFormatter={(value) => `${value}M`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: theme.palette.background.paper,
                            border: `1px solid ${theme.palette.divider}`,
                            borderRadius: 8,
                            fontSize: 12
                          }}
                        />
                        <Bar 
                          dataKey="value" 
                          fill={theme.palette.primary.main}
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>

          {/* Revenue Chart */}
          <Box>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                      Revenue
                    </Typography>
                    <Box display="flex" gap={2}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            backgroundColor: theme.palette.primary.main,
                          }}
                        />
                        <Typography variant="body2" fontSize="0.75rem">
                          Current Week $58,211
                        </Typography>
                      </Box>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            backgroundColor: alpha(theme.palette.text.secondary, 0.3),
                          }}
                        />
                        <Typography variant="body2" fontSize="0.75rem">
                          Previous Week $68,768
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.text.secondary, 0.1)} />
                        <XAxis 
                          dataKey="month" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
                        />
                        <YAxis 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
                          tickFormatter={(value) => `${value}M`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: theme.palette.background.paper,
                            border: `1px solid ${theme.palette.divider}`,
                            borderRadius: 8,
                            fontSize: 12
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="currentWeek"
                          stroke={theme.palette.primary.main}
                          fillOpacity={1}
                          fill="url(#colorCurrent)"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="previousWeek"
                          stroke={alpha(theme.palette.text.secondary, 0.5)}
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mt: 3 }}>
          {/* Revenue by Location */}
          <Box>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={600} mb={3}>
                    Revenue by Location
                  </Typography>
                  <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      World Map Visualization
                    </Typography>
                  </Box>
                  <Box mt={2}>
                    {locationRevenue.map((item, index) => (
                      <motion.div
                        key={item.location}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="center"
                          py={1}
                          borderBottom={index < locationRevenue.length - 1 ? `1px solid ${theme.palette.divider}` : 'none'}
                        >
                          <Typography variant="body2" fontSize="0.875rem">
                            {item.location}
                          </Typography>
                          <Typography variant="body2" fontWeight={600} fontSize="0.875rem">
                            {item.revenue}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>

          {/* Top Selling Products */}
          <Box>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={600} mb={3}>
                    Top Selling Products
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                            Name
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                            Price
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                            Quantity
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                            Amount
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {topSellingProducts.map((product, index) => (
                          <TableRow
                            key={product.name}
                            component={motion.tr}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            sx={{ '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.05) } }}
                          >
                            <TableCell sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                              {product.name}
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.875rem' }}>
                              ${product.price}
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.875rem' }}>
                              {product.quantity}
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                              ${product.amount.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </motion.div>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mt: 3 }}>
          {/* Total Sales */}
          <Box>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={600} mb={3}>
                    Total Sales
                  </Typography>
                  <Box sx={{ height: 200 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={totalSalesData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {totalSalesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: theme.palette.background.paper,
                            border: `1px solid ${theme.palette.divider}`,
                            borderRadius: 8,
                            fontSize: 12
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                  <Box mt={2}>
                    {totalSalesData.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="center"
                          py={0.5}
                        >
                          <Box display="flex" alignItems="center" gap={1}>
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: item.color,
                              }}
                            />
                            <Typography variant="body2" fontSize="0.875rem">
                              {item.name}
                            </Typography>
                          </Box>
                          <Typography variant="body2" fontWeight={600} fontSize="0.875rem">
                            ${item.value}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>

          {/* Right Sidebar - Activities and Contacts */}
          <Box>
            <Box sx={{ display: 'grid', gap: 3 }}>
              {/* Activities */}
              <Box>
                <motion.div variants={itemVariants}>
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" fontWeight={600} mb={3}>
                        Activities
                      </Typography>
                      <List disablePadding>
                        {activities.slice(0, 5).map((activity, index) => (
                          <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <ListItem
                              disablePadding
                              sx={{
                                mb: 2,
                                '&:hover': {
                                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                },
                                borderRadius: 1,
                                p: 1,
                              }}
                            >
                              <ListItemAvatar>
                                <Avatar
                                  src={activity.user.avatar}
                                  sx={{ width: 32, height: 32 }}
                                />
                              </ListItemAvatar>
                              <ListItemText
                                primary={activity.action}
                                secondary={activity.time}
                                primaryTypographyProps={{
                                  fontSize: '0.875rem',
                                  fontWeight: 500,
                                }}
                                secondaryTypographyProps={{
                                  fontSize: '0.75rem',
                                }}
                              />
                            </ListItem>
                          </motion.div>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>

              {/* Contacts */}
              <Box>
                <motion.div variants={itemVariants}>
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" fontWeight={600} mb={3}>
                        Contacts
                      </Typography>
                      <List disablePadding>
                        {contacts.map((contact, index) => (
                          <motion.div
                            key={contact.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <ListItem
                              disablePadding
                              sx={{
                                mb: 1,
                                '&:hover': {
                                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                },
                                borderRadius: 1,
                                p: 1,
                              }}
                            >
                              <ListItemAvatar>
                                <Avatar
                                  src={contact.avatar}
                                  sx={{ width: 32, height: 32 }}
                                />
                              </ListItemAvatar>
                              <ListItemText
                                primary={contact.name}
                                primaryTypographyProps={{
                                  fontSize: '0.875rem',
                                  fontWeight: 500,
                                }}
                              />
                            </ListItem>
                          </motion.div>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

export default Dashboard;