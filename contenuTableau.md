## Annonce

**Available from:** 2026-12-03

*From the M2DS quiz by R. Douc and S. Schechtman.*

Let $\pi(x)=\frac{e^{-x^2/2}}{\sqrt{2\pi}}$ be the density of the standard normal distribution $N(0,1)$.
Which of the following assertions are true?

1. **(a)** $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_{y/2}(\mathrm{d}x)$.
2. **(b)** If $X\sim N(0,1)$, then $Y=X/2$ has density $y\mapsto \pi(y/2)/2$.
3. **(c)** If $(X,Y)\sim\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, then $Y\sim N(0,4)$ and $Y=2X$.
4. **(d)** $\pi(\mathrm{d}x)\delta_x(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_y(\mathrm{d}x)$.
5. **(e)** $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)=\pi(\mathrm{d}y)\delta_{2y}(\mathrm{d}x)$.
6. **(f)** If $X\sim N(0,1)$, then $Y=X/2$ has density $y\mapsto 2\pi(2y)$.
7. **(g)** If $(X,Y)\sim\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, then $Y\sim N(0,2)$ and $Y=2X$.

### Statement

The true assertions are **(c), (d), and (f)**.

### Answer

Under $\pi(\mathrm{d}x)\delta_{2x}(\mathrm{d}y)$, we have $X\sim N(0,1)$ and $Y=2X$ almost surely. Therefore $Y\sim N(0,4)$: **(c)** is true and **(g)** is false.

For **(a)**, the $y$-marginal on the left is $N(0,4)$, whereas the $y$-marginal on the right is $N(0,1)$, so the measures differ. For **(e)**, the left-hand measure is supported on $y=2x$ and the right-hand measure on $x=2y$; these lines intersect only at the origin, which has zero mass. Thus **(e)** is also false.

Both sides of **(d)** are the law of $(X,X)$, so they are equal. Finally, the change of variables $x=2y$ gives the density of $Y=X/2$ as $2\pi(2y)$. Hence **(f)** is true and **(b)** is false.

## Annonce

**Available from:** 2026-12-03

*From the M2DS quiz by R. Douc and S. Schechtman.*

Let $\pi\ne\phi$ be two positive probability densities on $\mathbb R$ such that, for some $\epsilon>0$,
$$\pi(x)\ge\epsilon\phi(x)\qquad\text{for all }x\in\mathbb R.$$
Assume that we can sample from $\phi$, and define the Markov kernels
$$
\begin{aligned}
P_0(x,\mathrm{d}y)
&=\frac{\epsilon\phi(x)}{\pi(x)}\phi(y)\,\mathrm{d}y
 +\left(1-\frac{\epsilon\phi(x)}{\pi(x)}\right)\delta_x(\mathrm{d}y),\\
P_1(x,\mathrm{d}y)
&=\alpha(x,y)\phi(y)\,\mathrm{d}y
 +\left(1-\int\alpha(x,z)\phi(z)\,\mathrm{d}z\right)\delta_x(\mathrm{d}y),
\end{aligned}
$$
where $\alpha(x,y)=\min\left\{\frac{\pi(y)\phi(x)}{\pi(x)\phi(y)},1\right\}$.

Which of the following assertions are true?

1. **(a)** $P_0$ is $\pi$-reversible.
2. **(b)** $P_0$ is $\phi$-reversible.
3. **(c)** $P_1$ is $\pi$-reversible.
4. **(d)** $P_0$ has a unique invariant probability measure, $\pi$.
5. **(e)** $\phi$ is an invariant distribution for $P_0$.

### Statement

The true assertions are **(a), (c), and (d)**.

### Answer

For **(a)**, the off-diagonal part of $\pi(\mathrm{d}x)P_0(x,\mathrm{d}y)$ has density $\epsilon\phi(x)\phi(y)$, which is symmetric. The remaining part is supported on the diagonal, so $P_0$ is $\pi$-reversible.

For **(c)**, the off-diagonal density of $\pi(\mathrm{d}x)P_1(x,\mathrm{d}y)$ is
$$
\pi(x)\phi(y)\alpha(x,y)
=\min\{\pi(x)\phi(y),\pi(y)\phi(x)\},
$$
which is symmetric. The diagonal part is symmetric as well, so $P_1$ is $\pi$-reversible.

To prove **(d)**, set $w(x)=\epsilon\phi(x)/\pi(x)>0$ and let $\mu$ be any invariant probability measure for $P_0$. With $c=\int w(x)\,\mu(\mathrm{d}x)>0$, invariance gives
$$w(y)\,\mu(\mathrm{d}y)=c\,\phi(y)\,\mathrm{d}y.$$
Consequently $\mu(\mathrm{d}y)=(c/\epsilon)\pi(y)\,\mathrm{d}y$. Since $\mu$ and $\pi$ are probability measures, $\mu=\pi$.

Thus **(e)** is false because $\phi\ne\pi$ and $\pi$ is the unique invariant probability. Assertion **(b)** is false too: reversibility with respect to $\phi$ would imply that $\phi$ is invariant.
