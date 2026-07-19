
interface Env {
  // 環境変数をここで定義
}

interface RequestBody {
  name: string;
  email: string;
  message: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const requestBody = await context.request.json<RequestBody>();
    const { name, email, message } = requestBody;

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const send_request = new Request('https://api.mailchannels.net/tx/v1/send', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: email, name: name }],
          },
        ],
        from: {
          email: 'contact@umitonelab.com',
          name: 'Umitone Lab',
        },
        subject: '【Umitone Lab】お問い合わせありがとうございます',
        content: [
          {
            type: 'text/plain',
            value: `
${name}様

この度はお問い合わせいただき、誠にありがとうございます。
以下の内容でお問い合わせを受け付けました。

--------------------
お名前: ${name}
メールアドレス: ${email}
メッセージ:
${message}
--------------------

内容を確認の上、担当者より改めてご連絡させていただきます。
今しばらくお待ちください。

※このメールはシステムからの自動返信です。

Umitone Lab
`,
          },
        ],
      }),
    });

    const response = await fetch(send_request);

    if (response.status === 202) {
      return new Response(JSON.stringify({ message: 'Email sent successfully' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const errorText = await response.text();
    return new Response(JSON.stringify({ error: `Failed to send email: ${errorText}` }), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
