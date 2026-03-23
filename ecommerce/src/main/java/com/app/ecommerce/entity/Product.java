package com.app.ecommerce.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name="product")
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="id")
    private Long id;

    @Column(name="name")
    private String name;

    @Column(name="description")
    private String description;

    @Column(name="active")
    private boolean isActive;

    @Column(name="price")
    private float price;

    @Column(name="stock_units")
    private int stockUnits;

    @Column(name="image_name")
    private String imageName;

    @ManyToOne
    @JoinColumn(name="category_id", nullable = true)
    private ProductCategory category;

}
