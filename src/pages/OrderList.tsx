import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  IconButton,
  Checkbox,
  TextField,
  InputAdornment,
  TablePagination,
  Menu,
  MenuItem,
  useTheme,
  alpha,
  Toolbar,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  MoreVert as MoreVertIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { Order } from '../types';
import { orders as initialOrders } from '../utils/mockData';

const OrderList: React.FC = () => {
  const theme = useTheme();
  const [orders] = useState<Order[]>(initialOrders);
  const [selected, setSelected] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState<keyof Order>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterStatus] = useState<string>('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRow, setSelectedRow] = useState<string | null>(null);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Complete':
        return 'success';
      case 'In Progress':
        return 'primary';
      case 'Pending':
        return 'warning';
      case 'Approved':
        return 'info';
      case 'Rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.address.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = filterStatus ? order.status === filterStatus : true;
      
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      return sortOrder === 'asc' 
        ? (aValue < bValue ? -1 : 1)
        : (aValue > bValue ? -1 : 1);
    });

    return filtered;
  }, [orders, searchQuery, sortBy, sortOrder, filterStatus]);

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelected(filteredAndSortedOrders.map(order => order.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (orderId: string) => {
    setSelected(prev => 
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSort = (column: keyof Order) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, orderId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(orderId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const paginatedOrders = filteredAndSortedOrders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={600} mb={3}>
        Order List
      </Typography>

      <Card>
        <CardContent sx={{ p: 0 }}>
          {/* Toolbar */}
          <Toolbar
            sx={{
              pl: 2,
              pr: 1,
              ...(selected.length > 0 && {
                bgcolor: alpha(theme.palette.primary.main, 0.12),
              }),
            }}
          >
            {selected.length > 0 ? (
              <Typography
                sx={{ flex: '1 1 100%' }}
                color="inherit"
                variant="subtitle1"
                component="div"
              >
                {selected.length} selected
              </Typography>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <IconButton
                    sx={{
                      backgroundColor: theme.palette.primary.main,
                      color: 'white',
                      '&:hover': {
                        backgroundColor: theme.palette.primary.dark,
                      },
                    }}
                  >
                    <AddIcon />
                  </IconButton>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <IconButton>
                    <FilterIcon />
                  </IconButton>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <IconButton>
                    <SortIcon />
                  </IconButton>
                </motion.div>
              </Box>
            )}

            <TextField
              size="small"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: 300,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
          </Toolbar>

          {/* Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox
                      indeterminate={selected.length > 0 && selected.length < filteredAndSortedOrders.length}
                      checked={filteredAndSortedOrders.length > 0 && selected.length === filteredAndSortedOrders.length}
                      onChange={handleSelectAll}
                    />
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('id')}
                  >
                    Order ID
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('user')}
                  >
                    User
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('project')}
                  >
                    Project
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('address')}
                  >
                    Address
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('date')}
                  >
                    Date
                  </TableCell>
                  <TableCell 
                    sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary, cursor: 'pointer' }}
                    onClick={() => handleSort('status')}
                  >
                    Status
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem', color: theme.palette.text.secondary }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <AnimatePresence>
                  {paginatedOrders.map((order, index) => (
                    <TableRow
                      key={order.id}
                      component={motion.tr}
                      variants={rowVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      transition={{ delay: index * 0.05 }}
                      selected={selected.includes(order.id)}
                      sx={{
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.primary.main, 0.05),
                        },
                        cursor: 'pointer',
                      }}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={selected.includes(order.id)}
                          onChange={() => handleSelectOne(order.id)}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.875rem', fontWeight: 600, color: theme.palette.primary.main }}>
                        {order.id}
                      </TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={2}>
                          <Avatar
                            src={order.user.avatar}
                            sx={{ width: 32, height: 32 }}
                          />
                          <Typography variant="body2" fontWeight={500} fontSize="0.875rem">
                            {order.user.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.875rem' }}>
                        {order.project}
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.875rem' }}>
                        {order.address}
                      </TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <CalendarIcon sx={{ fontSize: 16, color: theme.palette.text.secondary }} />
                          <Typography variant="body2" fontSize="0.875rem">
                            {order.date}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Chip
                            label={order.status}
                            color={getStatusColor(order.status) as any}
                            variant="outlined"
                            size="small"
                            sx={{
                              fontSize: '0.75rem',
                              fontWeight: 500,
                              borderRadius: 1.5,
                              height: 24,
                            }}
                          />
                        </motion.div>
                      </TableCell>
                      <TableCell>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <IconButton
                            size="small"
                            onClick={(e) => handleMenuClick(e, order.id)}
                            sx={{ color: theme.palette.text.secondary }}
                          >
                            <MoreVertIcon fontSize="small" />
                          </IconButton>
                        </motion.div>
                      </TableCell>
                    </TableRow>
                  ))}
                </AnimatePresence>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredAndSortedOrders.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{
              borderTop: `1px solid ${theme.palette.divider}`,
              '& .MuiTablePagination-toolbar': {
                px: 2,
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            boxShadow: theme.shadows[8],
            border: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        <MenuItem onClick={handleMenuClose} sx={{ fontSize: '0.875rem' }}>
          View Details
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ fontSize: '0.875rem' }}>
          Edit Order
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ fontSize: '0.875rem', color: theme.palette.error.main }}>
          Delete Order
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default OrderList;