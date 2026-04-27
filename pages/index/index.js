const formatNow = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
};

Page({
  data: {
    post: {
      content: '今天天气不错，约朋友去公园散步 🌤️',
      publishTime: formatNow(),
      likes: 12
    },
    draft: {
      content: '今天天气不错，约朋友去公园散步 🌤️',
      publishTime: formatNow(),
      likes: 12
    }
  },

  onContentInput(e) {
    this.setData({
      'draft.content': e.detail.value
    });
  },

  onPublishTimeInput(e) {
    this.setData({
      'draft.publishTime': e.detail.value
    });
  },

  onLikesInput(e) {
    this.setData({
      'draft.likes': e.detail.value
    });
  },

  applyChanges() {
    const likesValue = Number(this.data.draft.likes);
    const safeLikes = Number.isFinite(likesValue) && likesValue >= 0 ? Math.floor(likesValue) : 0;

    this.setData({
      post: {
        content: this.data.draft.content || '（未填写内容）',
        publishTime: this.data.draft.publishTime || formatNow(),
        likes: safeLikes
      },
      'draft.likes': safeLikes
    });

    wx.showToast({
      title: '已更新朋友圈',
      icon: 'success'
    });
  },

  resetDraft() {
    this.setData({
      draft: {
        content: this.data.post.content,
        publishTime: this.data.post.publishTime,
        likes: this.data.post.likes
      }
    });
  },

  increaseLike() {
    this.setData({
      'post.likes': this.data.post.likes + 1,
      'draft.likes': this.data.post.likes + 1
    });
  },

  decreaseLike() {
    const next = Math.max(0, this.data.post.likes - 1);
    this.setData({
      'post.likes': next,
      'draft.likes': next
    });
  }
});
