// Restaurant detail page: the create screen (RestaurantForm) with the restaurant's information filled in, editable in
// place (user 2026-10-21: reuse the create screen). Breadcrumb "Danh sách nhà hàng / <name>"; "Lưu lại" turns on after
// a change.
import React from 'react';
import RestaurantForm from '../restaurant-form/RestaurantForm';
import { RESTAURANTS } from '../data/restaurants';

const DetailPage: React.FC = () => <RestaurantForm restaurant={RESTAURANTS[0]} />;

export default DetailPage;
