export type Field = {
  key: string
  label: string
  type?: 'text' | 'textarea' | 'number' | 'select' | 'category' | 'image' | 'date' | 'readonly'
  options?: string[]
  required?: boolean
}

export type Section = {
  slug: string
  label: string
  group: 'Catalogue' | 'Inbox' | 'Website' | 'Security'
  /** Set for screens that are a list of records. */
  records?: {
    singular: string
    title: string
    columns: string[]
    fields: Field[]
    canAdd?: boolean
    /** Field that holds publish state or progress, changed from the list. */
    status?: string
  }
}

const f = (key: string, label: string, extra: Partial<Field> = {}): Field => ({ key, label, ...extra })
const select = (key: string, label: string, options: string[]) => f(key, label, { type: 'select', options })
const ro = (key: string, label: string) => f(key, label, { type: 'readonly' })
const publish = select('state', 'Visibility', ['Published', 'Draft'])

export const sections: Section[] = [
  { slug: 'puppies', label: 'Puppies', group: 'Catalogue', records: { singular: 'puppy', title: 'name', columns: ['name', 'sex', 'availability', 'adoptionFee', 'state'], status: 'state', canAdd: true, fields: [
    f('name', 'Name', { required: true }), select('sex', 'Sex', ['Male', 'Female']), f('ageWeeks', 'Age in weeks', { type: 'number' }), f('adoptionFee', 'Adoption fee ($)', { type: 'number' }),
    select('availability', 'Availability', ['Available', 'Reserved', 'Adopted']), f('coatColor', 'Coat colour'), f('eyeColor', 'Eye colour'), f('personality', 'Personality (comma separated)'),
    f('description', 'Description', { type: 'textarea' }), f('image', 'Photo', { type: 'image' }), f('image2', 'Second photo', { type: 'image' }), f('image3', 'Third photo', { type: 'image' }), publish ] } },
  { slug: 'products', label: 'Products', group: 'Catalogue', records: { singular: 'product', title: 'name', columns: ['name', 'category', 'price', 'stock', 'state'], status: 'state', canAdd: true, fields: [
    f('name', 'Name', { required: true }), f('category', 'Category', { type: 'category', required: true }), f('price', 'Price ($)', { type: 'number', required: true }), f('previousPrice', 'Previous price ($)', { type: 'number' }),
    f('stock', 'Stock quantity', { type: 'number' }), f('variants', 'Variants (e.g. Size: S, M, L)', { type: 'textarea' }), f('description', 'Description', { type: 'textarea' }), f('details', 'Details (one per line)', { type: 'textarea' }), select('featured', 'Show on homepage', ['No', 'Yes']), f('image', 'Photo', { type: 'image' }), f('image2', 'Second photo', { type: 'image' }), publish ] } },
  { slug: 'categories', label: 'Categories', group: 'Catalogue', records: { singular: 'category', title: 'name', columns: ['name', 'description'], canAdd: true, fields: [
    f('name', 'Name', { required: true }), f('description', 'Description', { type: 'textarea' }), f('image', 'Image', { type: 'image' }) ] } },
  { slug: 'media', label: 'Media library', group: 'Catalogue' },
  { slug: 'orders', label: 'Orders', group: 'Inbox', records: { singular: 'order', title: 'number', columns: ['number', 'customer', 'total', 'date', 'progress'], status: 'progress', fields: [
    ro('number', 'Order number'), ro('customer', 'Customer'), ro('email', 'Email'), ro('phone', 'Phone'), ro('address', 'Delivery address'), ro('items', 'Items'), ro('total', 'Total ($)'), ro('date', 'Date'),
    select('progress', 'Progress', ['Awaiting payment', 'Paid', 'Dispatched', 'Completed', 'Cancelled']), f('notes', 'Private notes', { type: 'textarea' }) ] } },
  { slug: 'customers', label: 'Customers', group: 'Inbox', records: { singular: 'customer', title: 'name', columns: ['name', 'email', 'phone'], fields: [
    f('name', 'Name', { required: true }), f('email', 'Email'), f('phone', 'Phone'), f('address', 'Address'), f('notes', 'Private notes', { type: 'textarea' }) ] } },
  { slug: 'enquiries', label: 'Puppy enquiries', group: 'Inbox', records: { singular: 'enquiry', title: 'name', columns: ['name', 'puppy', 'date', 'progress'], status: 'progress', fields: [
    ro('name', 'Name'), ro('email', 'Email'), ro('phone', 'Phone'), ro('state', 'State'), ro('puppy', 'Puppy'), ro('living', 'Living situation'), ro('experience', 'Dog experience'), ro('date', 'Date'), ro('message', 'Message'),
    select('progress', 'Progress', ['New', 'Contacted', 'Approved', 'Declined', 'Closed']), f('notes', 'Private notes', { type: 'textarea' }) ] } },
  { slug: 'messages', label: 'Contact messages', group: 'Inbox', records: { singular: 'message', title: 'name', columns: ['name', 'subject', 'date', 'progress'], status: 'progress', fields: [
    ro('name', 'Name'), ro('email', 'Email'), ro('phone', 'Phone'), ro('subject', 'Subject'), ro('date', 'Date'), ro('message', 'Message'), select('progress', 'Progress', ['New', 'Replied', 'Closed']) ] } },
  { slug: 'subscribers', label: 'Subscribers', group: 'Inbox', records: { singular: 'subscriber', title: 'email', columns: ['email', 'date'], canAdd: true, fields: [
    f('email', 'Email', { required: true }), f('date', 'Joined', { type: 'date' }) ] } },
  { slug: 'journal', label: 'Journal', group: 'Website', records: { singular: 'post', title: 'title', columns: ['title', 'tag', 'state'], status: 'state', canAdd: true, fields: [
    f('title', 'Title', { required: true }), f('tag', 'Tag'), f('excerpt', 'Summary', { type: 'textarea' }), f('body', 'Article', { type: 'textarea' }), f('image', 'Image', { type: 'image' }), publish ] } },
  { slug: 'reviews', label: 'Reviews', group: 'Website', records: { singular: 'review', title: 'name', columns: ['name', 'productName', 'rating', 'progress'], status: 'progress', fields: [
    ro('name', 'Name'), ro('productName', 'Product'), ro('rating', 'Rating'), ro('text', 'Review'), select('progress', 'Progress', ['Waiting', 'Approved', 'Hidden']) ] } },
  { slug: 'content', label: 'Website content', group: 'Website' },
  { slug: 'settings', label: 'Settings', group: 'Website' },
  { slug: 'reports', label: 'Reports', group: 'Website' },
  { slug: 'activity', label: 'Activity log', group: 'Security' },
  { slug: 'notifications', label: 'Notifications', group: 'Security' },
  { slug: 'account', label: 'Account', group: 'Security' },
]
