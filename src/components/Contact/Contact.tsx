import { useState } from 'react'
import * as styles from './Contact.css'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('submitting')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    }
  }

  const getButtonText = () => {
    switch (submitStatus) {
      case 'submitting':
        return '送信中...'
      case 'success':
        return '送信成功'
      case 'error':
        return '再試行'
      default:
        return '送信する'
    }
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.title}>Contact</h2>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Let's work together</h3>
            <p className={styles.infoDescription}>
              プロジェクトのご相談、お見積もりのご依頼など、 お気軽にお問い合わせください。
            </p>
            <div className={styles.infoItems}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📧</span>
                <span className={styles.infoText}>contact@umitonelab.com</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <span className={styles.infoText}>Kobe, Japan</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🕐</span>
                <span className={styles.infoText}>平日 9:00 - 18:00</span>
              </div>
            </div>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="お名前"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                required
                disabled={submitStatus === 'submitting'}
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="email"
                name="email"
                placeholder="メールアドレス"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                required
                disabled={submitStatus === 'submitting'}
              />
            </div>
            <div className={styles.formGroup}>
              <textarea
                name="message"
                placeholder="メッセージ"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                rows={5}
                required
                disabled={submitStatus === 'submitting'}
              />
            </div>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={submitStatus === 'submitting' || submitStatus === 'success'}
            >
              {getButtonText()}
            </button>
            {submitStatus === 'success' && (
              <p className={styles.successMessage}>
                お問い合わせありがとうございます。確認メールを送信しました。
              </p>
            )}
            {submitStatus === 'error' && (
              <p className={styles.errorMessage}>
                送信に失敗しました。時間をおいて再度お試しください。
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
