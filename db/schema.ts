import { sql } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const roleNames = ["SUPER_ADMIN", "ADMIN", "AGENT", "EDITOR"] as const;
export const propertyPurposes = ["SALE", "RENT"] as const;
export const propertyTypes = [
  "HOUSE",
  "APARTMENT",
  "FLAT",
  "PLOT",
  "COMMERCIAL",
  "OFFICE",
  "SHOP",
  "FARMHOUSE",
  "PENTHOUSE",
  "VILLA",
  "WAREHOUSE",
  "OTHER",
] as const;
export const propertyStatuses = [
  "DRAFT",
  "PUBLISHED",
  "SOLD",
  "RENTED",
  "UNDER_OFFER",
  "ARCHIVED",
] as const;
export const areaUnits = [
  "MARLA",
  "KANAL",
  "SQUARE_FEET",
  "SQUARE_YARDS",
  "SQUARE_METERS",
] as const;
export const inquiryStatuses = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "FOLLOW_UP",
  "CLOSED",
  "LOST",
] as const;

const timestamp = (name: string) =>
  text(name).notNull().default(sql`CURRENT_TIMESTAMP`);

export const roles = sqliteTable("roles", {
  name: text("name", { enum: roleNames }).primaryKey(),
  description: text("description").notNull().default(""),
  createdAt: timestamp("created_at"),
});

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    fullName: text("full_name"),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    lastSeenAt: timestamp("last_seen_at"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
  },
  (table) => [uniqueIndex("idx_users_email").on(table.email)],
);

export const userRoles = sqliteTable(
  "user_roles",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    roleName: text("role_name", { enum: roleNames })
      .notNull()
      .references(() => roles.name, { onDelete: "cascade" }),
    grantedBy: text("granted_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at"),
  },
  (table) => [primaryKey({ columns: [table.userId, table.roleName] })],
);

export const agents = sqliteTable(
  "agents",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    designation: text("designation"),
    bio: text("bio"),
    phone: text("phone").notNull(),
    whatsapp: text("whatsapp"),
    email: text("email").notNull(),
    photoUrl: text("photo_url"),
    experienceYears: integer("experience_years"),
    specialization: text("specialization"),
    verified: integer("verified", { mode: "boolean" }).notNull().default(false),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_agents_slug").on(table.slug),
    uniqueIndex("idx_agents_user_id").on(table.userId),
    index("idx_agents_active").on(table.active),
  ],
);

export const projects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    developer: text("developer").notNull(),
    summary: text("summary"),
    description: text("description"),
    status: text("status").notNull().default("UPCOMING"),
    startingPrice: integer("starting_price"),
    currency: text("currency").notNull().default("PKR"),
    city: text("city").notNull().default("Islamabad"),
    sector: text("sector"),
    location: text("location").notNull(),
    address: text("address"),
    latitude: real("latitude"),
    longitude: real("longitude"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    publishedAt: text("published_at"),
    createdBy: text("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    updatedBy: text("updated_by").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_projects_slug").on(table.slug),
    index("idx_projects_status_featured").on(table.status, table.featured),
    index("idx_projects_location").on(table.location),
  ],
);

export const properties = sqliteTable(
  "properties",
  {
    id: text("id").primaryKey(),
    propertyCode: text("property_code").notNull(),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    shortDescription: text("short_description"),
    description: text("description").notNull(),
    purpose: text("purpose", { enum: propertyPurposes }).notNull(),
    propertyType: text("property_type", { enum: propertyTypes }).notNull(),
    status: text("status", { enum: propertyStatuses }).notNull().default("DRAFT"),
    price: integer("price").notNull(),
    currency: text("currency").notNull().default("PKR"),
    bedrooms: integer("bedrooms"),
    bathrooms: integer("bathrooms"),
    area: real("area").notNull(),
    areaUnit: text("area_unit", { enum: areaUnits }).notNull(),
    city: text("city").notNull().default("Islamabad"),
    sector: text("sector"),
    location: text("location").notNull(),
    address: text("address"),
    latitude: real("latitude"),
    longitude: real("longitude"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    verified: integer("verified", { mode: "boolean" }).notNull().default(false),
    premium: integer("premium", { mode: "boolean" }).notNull().default(false),
    furnishingStatus: text("furnishing_status"),
    yearBuilt: integer("year_built"),
    agentId: text("agent_id").references(() => agents.id, { onDelete: "set null" }),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    createdBy: text("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    updatedBy: text("updated_by").references(() => users.id, {
      onDelete: "set null",
    }),
    publishedAt: text("published_at"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_properties_property_code").on(table.propertyCode),
    uniqueIndex("idx_properties_slug").on(table.slug),
    index("idx_properties_status_created_at").on(table.status, table.createdAt),
    index("idx_properties_purpose_type_status").on(
      table.purpose,
      table.propertyType,
      table.status,
    ),
    index("idx_properties_location_status").on(table.location, table.status),
    index("idx_properties_agent_id").on(table.agentId),
    index("idx_properties_project_id").on(table.projectId),
  ],
);

export const propertyFeatures = sqliteTable(
  "property_features",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    propertyId: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
  },
  (table) => [uniqueIndex("idx_property_features_unique").on(table.propertyId, table.label)],
);

export const propertyAmenities = sqliteTable(
  "property_amenities",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    propertyId: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
  },
  (table) => [uniqueIndex("idx_property_amenities_unique").on(table.propertyId, table.label)],
);

export const media = sqliteTable(
  "media",
  {
    id: text("id").primaryKey(),
    objectKey: text("object_key").notNull(),
    originalName: text("original_name").notNull(),
    contentType: text("content_type").notNull(),
    byteSize: integer("byte_size").notNull(),
    altText: text("alt_text"),
    visibility: text("visibility", { enum: ["PUBLIC", "PRIVATE"] })
      .notNull()
      .default("PRIVATE"),
    uploadedBy: text("uploaded_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_media_object_key").on(table.objectKey),
    index("idx_media_uploaded_by_created_at").on(table.uploadedBy, table.createdAt),
  ],
);

export const propertyMedia = sqliteTable(
  "property_media",
  {
    propertyId: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    mediaId: text("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "cascade" }),
    position: integer("position").notNull().default(0),
  },
  (table) => [
    primaryKey({ columns: [table.propertyId, table.mediaId] }),
    index("idx_property_media_position").on(table.propertyId, table.position),
  ],
);

export const projectMedia = sqliteTable(
  "project_media",
  {
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    mediaId: text("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "cascade" }),
    position: integer("position").notNull().default(0),
  },
  (table) => [primaryKey({ columns: [table.projectId, table.mediaId] })],
);

export const inquiries = sqliteTable(
  "inquiries",
  {
    id: text("id").primaryKey(),
    propertyId: text("property_id").references(() => properties.id, {
      onDelete: "set null",
    }),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    agentId: text("agent_id").references(() => agents.id, { onDelete: "set null" }),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    message: text("message").notNull(),
    source: text("source").notNull().default("WEBSITE"),
    status: text("status", { enum: inquiryStatuses }).notNull().default("NEW"),
    adminNote: text("admin_note"),
    dedupeKey: text("dedupe_key").notNull(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_inquiries_dedupe_key").on(table.dedupeKey),
    index("idx_inquiries_status_created_at").on(table.status, table.createdAt),
    index("idx_inquiries_property_id").on(table.propertyId),
    index("idx_inquiries_agent_id").on(table.agentId),
  ],
);

export const propertySubmissions = sqliteTable(
  "property_submissions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    purpose: text("purpose", { enum: propertyPurposes }).notNull(),
    propertyType: text("property_type", { enum: propertyTypes }).notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    price: integer("price").notNull(),
    bedrooms: integer("bedrooms"),
    bathrooms: integer("bathrooms"),
    area: real("area").notNull(),
    areaUnit: text("area_unit", { enum: areaUnits }).notNull(),
    city: text("city").notNull().default("Islamabad"),
    sector: text("sector"),
    location: text("location").notNull(),
    address: text("address"),
    contactName: text("contact_name").notNull(),
    contactPhone: text("contact_phone").notNull(),
    contactEmail: text("contact_email"),
    status: text("status", {
      enum: ["PENDING_REVIEW", "APPROVED", "REJECTED", "CONVERTED"],
    })
      .notNull()
      .default("PENDING_REVIEW"),
    reviewNote: text("review_note"),
    reviewedBy: text("reviewed_by").references(() => users.id, {
      onDelete: "set null",
    }),
    reviewedAt: text("reviewed_at"),
    dedupeKey: text("dedupe_key").notNull(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
  },
  (table) => [
    uniqueIndex("idx_property_submissions_dedupe_key").on(table.dedupeKey),
    index("idx_property_submissions_status_created_at").on(table.status, table.createdAt),
  ],
);

export const propertySubmissionMedia = sqliteTable(
  "property_submission_media",
  {
    submissionId: text("submission_id")
      .notNull()
      .references(() => propertySubmissions.id, { onDelete: "cascade" }),
    mediaId: text("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "cascade" }),
    position: integer("position").notNull().default(0),
  },
  (table) => [primaryKey({ columns: [table.submissionId, table.mediaId] })],
);

export const contactSubmissions = sqliteTable(
  "contact_submissions",
  {
    id: text("id").primaryKey(),
    propertyId: text("property_id").references(() => properties.id, {
      onDelete: "set null",
    }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    subject: text("subject").notNull(),
    message: text("message").notNull(),
    status: text("status", { enum: ["NEW", "IN_PROGRESS", "RESOLVED", "SPAM"] })
      .notNull()
      .default("NEW"),
    dedupeKey: text("dedupe_key").notNull(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
  },
  (table) => [
    uniqueIndex("idx_contact_submissions_dedupe_key").on(table.dedupeKey),
    index("idx_contact_submissions_status_created_at").on(table.status, table.createdAt),
  ],
);

export const newsletterSubscribers = sqliteTable(
  "newsletter_subscribers",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    name: text("name"),
    status: text("status", { enum: ["ACTIVE", "UNSUBSCRIBED"] })
      .notNull()
      .default("ACTIVE"),
    consentedAt: timestamp("consented_at"),
    unsubscribedAt: text("unsubscribed_at"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
  },
  (table) => [uniqueIndex("idx_newsletter_subscribers_email").on(table.email)],
);

export const favorites = sqliteTable(
  "favorites",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    propertyId: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at"),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.propertyId] }),
    index("idx_favorites_user_created_at").on(table.userId, table.createdAt),
  ],
);

export const posts = sqliteTable(
  "posts",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    excerpt: text("excerpt"),
    content: text("content").notNull(),
    category: text("category").notNull(),
    featuredMediaId: text("featured_media_id").references(() => media.id, {
      onDelete: "set null",
    }),
    status: text("status", { enum: ["DRAFT", "PUBLISHED", "ARCHIVED"] })
      .notNull()
      .default("DRAFT"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    authorId: text("author_id").references(() => users.id, { onDelete: "set null" }),
    publishedAt: text("published_at"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at"),
    deletedAt: text("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_posts_slug").on(table.slug),
    index("idx_posts_status_published_at").on(table.status, table.publishedAt),
    index("idx_posts_category_status").on(table.category, table.status),
  ],
);

export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  isPublic: integer("is_public", { mode: "boolean" }).notNull().default(true),
  updatedBy: text("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at"),
});

export const requestRateLimits = sqliteTable(
  "request_rate_limits",
  {
    key: text("key").primaryKey(),
    count: integer("count").notNull().default(1),
    expiresAt: integer("expires_at").notNull(),
  },
  (table) => [index("idx_request_rate_limits_expires_at").on(table.expiresAt)],
);

export const submissionUploads = sqliteTable(
  "submission_uploads",
  {
    objectKey: text("object_key").primaryKey(),
    originalName: text("original_name").notNull(),
    contentType: text("content_type").notNull(),
    byteSize: integer("byte_size").notNull(),
    claimedSubmissionId: text("claimed_submission_id").references(
      () => propertySubmissions.id,
      { onDelete: "cascade" },
    ),
    expiresAt: integer("expires_at").notNull(),
    createdAt: timestamp("created_at"),
  },
  (table) => [
    index("idx_submission_uploads_claimed_submission_id").on(
      table.claimedSubmissionId,
    ),
    index("idx_submission_uploads_expires_at").on(table.expiresAt),
  ],
);
