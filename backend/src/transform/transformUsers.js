function transformUsers(rawUsers) {
  return rawUsers.map(user => ({
    user_id: user._id.toString(),
    name: user.name.trim(),
    email: user.email.toLowerCase(),
    created_at: user.createdAt,
    updated_at: user.updatedAt,
  }));
}

module.exports = { transformUsers };
