import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CSS/UserPanel.css';
import { AuthContext } from '../Context/AuthContext';
import { ShopContext } from '../Context/ShopContext';
import OrderTracking from '../Components/OrderTracking/OrderTracking';

const UserPanel = () => {
    const { currentUser, logout } = useContext(AuthContext);
    const { orderHistory } = useContext(ShopContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');
    const [savedAddresses, setSavedAddresses] = useState([
        {
            id: 1,
            type: 'Home',
            name: 'Home',
            address: '123 Main St',
            city: 'Mumbai',
            zipcode: '400001',
            phone: '9876543210'
        }
    ]);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [newAddress, setNewAddress] = useState({
        type: 'Home',
        name: '',
        address: '',
        city: '',
        zipcode: '',
        phone: ''
    });
    const [editProfile, setEditProfile] = useState(false);
    const [profileData, setProfileData] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: currentUser?.phone || '',
        avatar: currentUser?.avatar || '👤'
    });

    if (!currentUser) {
        return (
            <div className="user-panel">
                <div className="not-logged-in">
                    <p>Please login to access your profile</p>
                    <button onClick={() => navigate('/login')}>Go to Login</button>
                </div>
            </div>
        );
    }

    const handleAddAddress = () => {
        if (newAddress.name && newAddress.address && newAddress.city && newAddress.zipcode) {
            setSavedAddresses([
                ...savedAddresses,
                { ...newAddress, id: Date.now() }
            ]);
            setNewAddress({
                type: 'Home',
                name: '',
                address: '',
                city: '',
                zipcode: '',
                phone: ''
            });
            setShowAddressForm(false);
        }
    };

    const handleDeleteAddress = (id) => {
        setSavedAddresses(savedAddresses.filter(addr => addr.id !== id));
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="user-panel">
            <div className="user-panel-container">
                {/* Header */}
                <div className="user-header">
                    <div className="user-info">
                        <div className="user-avatar">{profileData.avatar}</div>
                        <div className="user-details">
                            <h2>Welcome, {profileData.name}!</h2>
                            <p>{profileData.email}</p>
                            {currentUser.role === 'admin' && (
                                <span className="admin-badge">👑 Admin</span>
                            )}
                        </div>
                    </div>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>

                {/* Tab Navigation */}
                <div className="tab-navigation">
                    <button
                        className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        👤 Profile
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        📦 Orders
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'addresses' ? 'active' : ''}`}
                        onClick={() => setActiveTab('addresses')}
                    >
                        📍 Addresses
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        ⚙️ Settings
                    </button>
                </div>

                {/* Tab Content */}
                <div className="tab-content">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="tab-pane">
                            <h3>Profile Information</h3>
                            {!editProfile ? (
                                <div className="profile-view">
                                    <div className="profile-item">
                                        <label>Full Name</label>
                                        <p>{profileData.name}</p>
                                    </div>
                                    <div className="profile-item">
                                        <label>Email</label>
                                        <p>{profileData.email}</p>
                                    </div>
                                    <div className="profile-item">
                                        <label>Phone</label>
                                        <p>{profileData.phone || 'Not set'}</p>
                                    </div>
                                    <div className="profile-item">
                                        <label>Account Type</label>
                                        <p>{currentUser.role === 'admin' ? 'Administrator' : 'Customer'}</p>
                                    </div>
                                    <div className="profile-item">
                                        <label>Member Since</label>
                                        <p>{new Date().toLocaleDateString()}</p>
                                    </div>
                                    <button className="edit-btn" onClick={() => setEditProfile(true)}>
                                        Edit Profile
                                    </button>
                                </div>
                            ) : (
                                <div className="profile-edit">
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            value={profileData.email}
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone</label>
                                        <input
                                            type="tel"
                                            value={profileData.phone}
                                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="button-group">
                                        <button className="save-btn" onClick={() => setEditProfile(false)}>
                                            Save Changes
                                        </button>
                                        <button className="cancel-btn" onClick={() => setEditProfile(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div className="tab-pane">
                            <h3>Your Orders</h3>
                            {orderHistory.length === 0 ? (
                                <div className="empty-state">
                                    <p>📦 No orders yet</p>
                                    <button onClick={() => navigate('/')}>Start Shopping</button>
                                </div>
                            ) : (
                                <div className="orders-list">
                                    {orderHistory.map((order) => (
                                        <div key={order.id} className="order-item">
                                            <div className="order-item-header">
                                                <span className="order-id">{order.id}</span>
                                                <span className="order-date">{order.date}</span>
                                                <span className="order-status">{order.status}</span>
                                            </div>
                                            <div className="order-item-details">
                                                <p>Items: {order.items.length}</p>
                                                <p className="order-amount">₹{Math.round(order.amount * 1.1)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Addresses Tab */}
                    {activeTab === 'addresses' && (
                        <div className="tab-pane">
                            <div className="addresses-header">
                                <h3>Saved Addresses</h3>
                                <button className="add-btn" onClick={() => setShowAddressForm(!showAddressForm)}>
                                    + Add Address
                                </button>
                            </div>

                            {showAddressForm && (
                                <div className="address-form">
                                    <h4>Add New Address</h4>
                                    <div className="form-grid">
                                        <select
                                            value={newAddress.type}
                                            onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}
                                        >
                                            <option value="Home">Home</option>
                                            <option value="Work">Work</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <input
                                            type="text"
                                            placeholder="Address Label"
                                            value={newAddress.name}
                                            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Street Address"
                                            value={newAddress.address}
                                            onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            placeholder="City"
                                            value={newAddress.city}
                                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Zip Code"
                                            value={newAddress.zipcode}
                                            onChange={(e) => setNewAddress({ ...newAddress, zipcode: e.target.value })}
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={newAddress.phone}
                                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="button-group">
                                        <button className="save-btn" onClick={handleAddAddress}>
                                            Save Address
                                        </button>
                                        <button className="cancel-btn" onClick={() => setShowAddressForm(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="addresses-list">
                                {savedAddresses.length === 0 ? (
                                    <p className="empty">No addresses saved yet</p>
                                ) : (
                                    savedAddresses.map((address) => (
                                        <div key={address.id} className="address-card">
                                            <div className="address-badge">{address.type}</div>
                                            <p className="address-name">{address.name}</p>
                                            <p className="address-text">{address.address}</p>
                                            <p className="address-text">{address.city}, {address.zipcode}</p>
                                            <p className="address-text">Phone: {address.phone}</p>
                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDeleteAddress(address.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="tab-pane">
                            <h3>Account Settings</h3>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>🔔 Notifications</h4>
                                        <p>Manage notification preferences</p>
                                    </div>
                                    <input type="checkbox" defaultChecked />
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>📧 Email Updates</h4>
                                        <p>Receive promotional emails</p>
                                    </div>
                                    <input type="checkbox" defaultChecked />
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>🔒 Two-Factor Authentication</h4>
                                        <p>Add extra security to your account</p>
                                    </div>
                                    <button className="enable-btn">Enable</button>
                                </div>
                                <div className="setting-item danger">
                                    <div className="setting-info">
                                        <h4>🗑️ Delete Account</h4>
                                        <p>Permanently delete your account</p>
                                    </div>
                                    <button className="delete-account-btn">Delete</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserPanel;
