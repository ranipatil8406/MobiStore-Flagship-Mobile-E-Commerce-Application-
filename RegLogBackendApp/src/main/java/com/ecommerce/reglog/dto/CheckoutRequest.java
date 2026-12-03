package com.ecommerce.reglog.dto;

import java.math.BigDecimal;
import java.util.List;

public class CheckoutRequest {

    private List<CartItemDto> items;

    public CheckoutRequest() {
    }

    public CheckoutRequest(List<CartItemDto> items) {
        this.items = items;
    }

    public List<CartItemDto> getItems() {
        return items;
    }

    public void setItems(List<CartItemDto> items) {
        this.items = items;
    }

    public static class CartItemDto {
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal price;

        public CartItemDto() {
        }

        public CartItemDto(Long productId, String productName, Integer quantity, BigDecimal price) {
            this.productId = productId;
            this.productName = productName;
            this.quantity = quantity;
            this.price = price;
        }

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public String getProductName() {
            return productName;
        }

        public void setProductName(String productName) {
            this.productName = productName;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }

        public BigDecimal getPrice() {
            return price;
        }

        public void setPrice(BigDecimal price) {
            this.price = price;
        }
    }
}
